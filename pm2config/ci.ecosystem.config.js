
module.exports = {
    /**
     * Application configuration section
     * http://pm2.keymetrics.io/docs/usage/application-declaration/
     */
    apps: [
        // First application
        {
            name: 'group-monali-ci-client',
            script: 'npm',
            args: 'start',
            env: {
                serverUrl: 'http://webdev.groupemonali.com/graphql',
                NODE_ENV: 'ci',
                PORT: 9404
            },
            "log_file": "logs/ci/app.log",
            "merge_logs": true,
            "log_date_format": "YYYY-MM-DD HH:mm Z"
        }
    ]
};
