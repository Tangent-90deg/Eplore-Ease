const { src, dest, watch, series, parallel } = require('gulp');
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');
const sourcemaps = require('gulp-sourcemaps');
const del = require('del');

const paths = {
  styles: {
    src: 'css/*.css',
    dest: 'dist/css'
  },
  scripts: {
    src: 'js/*.js',
    dest: 'dist/js'
  },
  html: {
    src: '*.html',
    dest: 'dist'
  },
  images: {
    src: 'images/**/*.{jpg,jpeg,png,webp,avif,svg}',
    dest: 'dist/images'
  },
  serviceWorker: {
    src: 'sw.js',
    dest: 'dist'
  }
};

function clean() {
  return del(['dist']);
}

function styles() {
  return src(paths.styles.src)
    .pipe(sourcemaps.init())
    .pipe(cleanCSS({ level: 2 }))
    .pipe(rename({ suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(dest(paths.styles.dest));
}

function scripts() {
  return src(paths.scripts.src)
    .pipe(dest(paths.scripts.dest));
}

function html() {
  return src(paths.html.src)
    .pipe(dest(paths.html.dest));
}

function images() {
  return src(paths.images.src)
    .pipe(dest(paths.images.dest));
}

function serviceWorker() {
  return src(paths.serviceWorker.src)
    .pipe(dest(paths.serviceWorker.dest));
}

function watchFiles() {
  watch(paths.styles.src, styles);
  watch(paths.scripts.src, scripts);
  watch(paths.html.src, html);
  watch(paths.images.src, images);
  watch(paths.serviceWorker.src, serviceWorker);
}

const build = series(clean, parallel(styles, scripts, html, images, serviceWorker));
const dev = series(build, watchFiles);

exports.clean = clean;
exports.styles = styles;
exports.scripts = scripts;
exports.html = html;
exports.images = images;
exports.serviceWorker = serviceWorker;
exports.build = build;
exports.watch = dev;
exports.default = build;
