# The website. Its context is what `node tools/site.mjs FOLDER` puts together, see .github/workflows/website.yml
FROM nginxinc/nginx-unprivileged:stable-alpine
COPY site/server/nginx.conf /etc/nginx/conf.d/default.conf
COPY . /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO /dev/null http://127.0.0.1:8080/index.html || exit 1
