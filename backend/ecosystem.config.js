// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: "backend",
      script: "server.js",
      instances: "max",   // use all CPU cores
      exec_mode: "cluster",
      kill_timeout: 3000
    }
  ]
};
