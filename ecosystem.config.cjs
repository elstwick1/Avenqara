// PM2 process file for the sandbox preview of the AVENQARA Worker (wrangler dev).
module.exports = {
  apps: [
    {
      name: 'avenqara',
      script: 'npx',
      args: 'wrangler dev --ip 0.0.0.0 --port 3000',
      cwd: '/home/user/webapp',
      env: { NODE_ENV: 'development' },
      watch: false,
      instances: 1,
      exec_mode: 'fork',
      max_memory_restart: '512M',
    },
  ],
}
