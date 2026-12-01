import { spawn } from 'node:child_process';

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const options = { stdio: 'inherit', shell: process.platform === 'win32' };
const tasks = [
  spawn(npm, ['run', 'dev', '--prefix', 'server'], options),
  spawn(npm, ['run', 'dev', '--prefix', 'client'], options),
];
let stopping = false;
function stop(signal = 'SIGINT') {
  if (stopping) return;
  stopping = true;
  for (const task of tasks) if (!task.killed) task.kill(signal);
}
process.on('SIGINT', () => stop('SIGINT'));
process.on('SIGTERM', () => stop('SIGTERM'));
for (const task of tasks) task.on('exit', (code) => {
  if (!stopping && code !== 0) { console.error(`A development process exited with code ${code}.`); stop(); }
});
