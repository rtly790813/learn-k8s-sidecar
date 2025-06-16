FROM nginx:alpine

# 安裝編譯所需的工具和依賴
RUN apk add --no-cache --virtual .build-deps \
    gcc \
    libc-dev \
    make \
    openssl-dev \
    pcre-dev \
    pcre2-dev \
    zlib-dev \
    linux-headers \
    curl \
    git \
    g++ \
    brotli-dev


# 下載 Nginx 原始碼（版本需與映像中的 Nginx 版本一致）
RUN NGINX_VERSION=$(nginx -v 2>&1 | grep -o '[0-9]\+\.[0-9]\+\.[0-9]\+') && \
    curl -fSL https://nginx.org/download/nginx-${NGINX_VERSION}.tar.gz -o nginx.tar.gz && \
    tar -zxvf nginx.tar.gz && \
    rm nginx.tar.gz

# 下載並編譯 ngx_brotli 模組
RUN git clone --recurse-submodules https://github.com/google/ngx_brotli.git

RUN cd nginx-${NGINX_VERSION} && \
    ./configure --with-compat --add-dynamic-module=../ngx_brotli

RUN cd nginx-${NGINX_VERSION} && \
    make modules

RUN cp nginx-${NGINX_VERSION}/objs/ngx_http_brotli_filter_module.so /usr/lib/nginx/modules/ && \
    cp nginx-${NGINX_VERSION}/objs/ngx_http_brotli_static_module.so /usr/lib/nginx/modules/

RUN rm -rf nginx-${NGINX_VERSION} ngx_brotli

# 修改 Nginx 配置文件以加載 Brotli 模組
RUN mkdir -p /etc/nginx/modules-enabled && \
    echo "load_module modules/ngx_http_brotli_filter_module.so;" > /etc/nginx/modules-enabled/brotli.conf && \
    echo "load_module modules/ngx_http_brotli_static_module.so;" >> /etc/nginx/modules-enabled/brotli.conf

# 清空編譯依賴以減小映像大小
RUN apk del .build-deps

COPY nginx.* /etc/nginx/