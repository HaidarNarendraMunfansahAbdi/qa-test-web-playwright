module.exports = {
    default: {
        paths: ['features/**/*.feature'],
        require: ['src/support/**/*.ts', 'src/steps/**/*.ts'],
        requireModule: ['tsx/cjs'],
        format: [
            'progress-bar',
            'allure-cucumberjs/reporter'
        ],
        formatOptions: {
            resultsDir: 'allure-results'
        }
    }
};