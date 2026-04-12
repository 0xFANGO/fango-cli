import {useState, useEffect, useRef, useCallback} from 'react';
import {spawn, type ChildProcess} from 'node:child_process';
import {createWriteStream, unlinkSync, existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {get as httpsGet} from 'node:https';
import {get as httpGet} from 'node:http';

export type PlayerStatus = 'idle' | 'loading' | 'playing' | 'paused';

export function useAudioPlayer(url: string) {
	const [status, setStatus] = useState<PlayerStatus>('idle');
	const processRef = useRef<ChildProcess | null>(null);
	const tmpFileRef = useRef<string | null>(null);
	const mountedRef = useRef(true);

	const getTmpPath = () => {
		if (!tmpFileRef.current) {
			tmpFileRef.current = join(tmpdir(), `fango-music-${Date.now()}.mp3`);
		}
		return tmpFileRef.current;
	};

	const download = useCallback(
		(): Promise<string> =>
			new Promise((resolve, reject) => {
				const dest = getTmpPath();
				if (existsSync(dest)) {
					resolve(dest);
					return;
				}

				const getter = url.startsWith('https') ? httpsGet : httpGet;
				const file = createWriteStream(dest);

				const request = getter(url, (res) => {
					// Follow redirects
					if (
						res.statusCode &&
						res.statusCode >= 300 &&
						res.statusCode < 400 &&
						res.headers.location
					) {
						file.close();
						const redirectGet = res.headers.location.startsWith('https')
							? httpsGet
							: httpGet;
						redirectGet(res.headers.location, (redirectRes) => {
							redirectRes.pipe(file);
							file.on('finish', () => {
								file.close();
								resolve(dest);
							});
						}).on('error', reject);
						return;
					}

					res.pipe(file);
					file.on('finish', () => {
						file.close();
						resolve(dest);
					});
				});

				request.on('error', (err) => {
					file.close();
					try {
						unlinkSync(dest);
					} catch {}
					reject(err);
				});
			}),
		[url],
	);

	const getPlayCommand = (): {cmd: string; args: (file: string) => string[]} => {
		if (process.platform === 'darwin') {
			return {cmd: 'afplay', args: (f) => [f]};
		}
		// Linux: try mpv first, fallback to ffplay
		return {cmd: 'mpv', args: (f) => ['--no-video', f]};
	};

	const play = useCallback(async () => {
		if (status === 'playing') return;

		if (status === 'paused' && processRef.current) {
			// Resume on macOS: send SIGCONT
			processRef.current.kill('SIGCONT');
			setStatus('playing');
			return;
		}

		setStatus('loading');
		try {
			const filePath = await download();
			if (!mountedRef.current) return;

			const {cmd, args} = getPlayCommand();
			const proc = spawn(cmd, args(filePath), {stdio: 'ignore'});
			processRef.current = proc;
			setStatus('playing');

			proc.on('close', () => {
				if (!mountedRef.current) return;
				processRef.current = null;
				setStatus('idle');
			});

			proc.on('error', () => {
				if (!mountedRef.current) return;
				processRef.current = null;
				setStatus('idle');
			});
		} catch {
			if (mountedRef.current) setStatus('idle');
		}
	}, [status, download]);

	const pause = useCallback(() => {
		if (status === 'playing' && processRef.current) {
			processRef.current.kill('SIGSTOP');
			setStatus('paused');
		}
	}, [status]);

	const stop = useCallback(() => {
		if (processRef.current) {
			processRef.current.kill('SIGKILL');
			processRef.current = null;
		}
		setStatus('idle');
	}, []);

	const toggle = useCallback(() => {
		if (status === 'playing') {
			pause();
		} else {
			void play();
		}
	}, [status, pause, play]);

	// Cleanup on unmount
	useEffect(() => {
		mountedRef.current = true;
		return () => {
			mountedRef.current = false;
			if (processRef.current) {
				processRef.current.kill('SIGKILL');
				processRef.current = null;
			}
			if (tmpFileRef.current && existsSync(tmpFileRef.current)) {
				try {
					unlinkSync(tmpFileRef.current);
				} catch {}
			}
		};
	}, []);

	return {status, toggle, play, pause, stop};
}
