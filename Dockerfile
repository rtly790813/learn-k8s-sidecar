FROM registry.access.redhat.com/ubi8/nodejs-20:1-73.1742991506

USER root
ENV USER=default
ENV USER_UID=1001
ENV USER_GID=100

# RUN yum update -y && \
#     yum install -y curl && \
#     yum clean all && \
#     rm -rf /var/cache/yum/*

# WORKDIR /app

# 複製本機 build 好的產物
COPY dist/standalone ./
COPY dist/public ./public
COPY dist/.next ./.next

RUN usermod -g $USER_GID $USER
USER $USER_UID

ENV NODE_ENV=production


# 紀錄應用程式的埠號
EXPOSE 3000

# 設定應用程式的主機名稱，由於 next 在啟用的時候預設不會是 127.0.0.1 或 0.0.0.0 (不知道為何)，而 nginx container 在同一個 pods 中必須透過這兩個 host 來抓取
ENV HOSTNAME=0.0.0.0

CMD ["node", "server.js"]

