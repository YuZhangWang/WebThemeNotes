/*
 * @author: YuZhangWang
 * @date: 2022-02-13 17:35:34
 * @link: https://yuzhang.wang/
 */

const Gulp = require('gulp')
const NodeMonitor = require('gulp-nodemon')
const BrowserSync = require('browser-sync').create()
const LessCompiler = require('gulp-less')

Gulp.task('less', () =>
{
    return Gulp.src('./assets/styles/main.less')
        .pipe(LessCompiler())
        .pipe(Gulp.dest('./styles'))
})

Gulp.task('copy_media', () =>
{
    return Gulp.src('./assets/media/**/*')
        .pipe(Gulp.dest('./media'))
})

Gulp.task('gulp_nodemon', () =>
{
    NodeMonitor(
    {
        script: 'App.js' // this is where my express server is
            ,
        ext: 'js' // nodemon watches *.js, *.html, *.css, *.ejs, *.less files
            ,
        env:
        {
            'NODE_ENV': 'development'
        }
    })
})

Gulp.task('sync', () =>
{
    BrowserSync.init(
    {
        port: 3002, // this can be any port, it will show our app
        proxy: 'http://localhost:3001/', // this is the port where express server works
        ui:
        {
            port: 3003
        }, // UI, can be any port
        reloadDelay: 1000 // Important, otherwise syncing will not work
    })

    Gulp.watch([
        './assets/media/**/*'
    ]).on('change', () =>
    {
        return Gulp.src('./assets/media/**/*')
            .pipe(Gulp.dest('./media'))
    })

    Gulp.watch([
        './**/*.less',
    ]).on('change', () =>
    {
        return Gulp.src('./assets/styles/main.less')
            .pipe(LessCompiler())
            .pipe(Gulp.dest('./styles'))
    })

    Gulp.watch([
        './**/*.js',
        './**/*.html',
        './**/*.css',
        './**/*.ejs'
    ]).on("change", BrowserSync.reload)
})

// gulp.task('default', ['gulp_nodemon', 'sync'])
Gulp.task('default', Gulp.parallel('gulp_nodemon', 'copy_media', 'less', 'sync'))