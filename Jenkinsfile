
pipeline {
    agent any

    tools {
        jdk 'JDK-25'
        nodejs 'NodeJS-22'
    }

    environment {
        URL = 'https://opensource-demo.orangehrmlive.com/'
        USERNAME = credentials('orangehrm-username')
        PASSWORD = credentials('orangehrm-password')
    }

    options {
        timeout(time: 30, unit: 'MINUTES')
        timestamps()
    }

    stages {
        stage('Environment Check') {
            steps {
                bat '''
                    java -version
                    node --version
                    npm --version
                    git --version
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }

    post {
        always {
            publishHTML(target: [
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report'
            ])

            allure([
                includeProperties: false,
                jdk: '',
                results: [[path: 'allure-results']]
            ])

            cleanWs()
        }
    }
}
