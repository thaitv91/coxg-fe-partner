module.exports = {
    /**
     * Application configuration section
     * http://pm2.keymetrics.io/docs/usage/application-declaration/
     */
    apps: [
        // First application
        {
            name: 'tesla-english-app',
            script: 'npm',
            args: 'start',
            env: {
                serverUrl: 'https://admin.coxg.io',
                NODE_ENV: 'production',
                PORT: 9505
            },
            "log_file": "logs/production/app.log",
            "merge_logs": true,
            "log_date_format": "YYYY-MM-DD HH:mm Z"
        }
    ]
};
