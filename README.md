# Node + nginx 部署同一個 POD (使用 sidecar 模式)

使用 helm-chart 來做 k8s 的管理 (使用 helm-chart 做測試目的是為了配合雲架(GCP)開放的專案客製化 k8s 的 yaml 檔案方式)

## Step 1 打包 next 專案

```ts
// yarn
yarn build

// pnpm
pnpm run build
```

## Step 2 執行 dist.sh

```ts
./dist.sh
```

## Step 3 Build node Dockerfile

```
docker build -t next-app .
```

## Step 4 Build nginx Dockerfile

```
docker build -t nginx-server ./nginx
```

## Step 5 Install helm chart

https://helm.sh/docs/intro/install/

## Step 6 執行 helm chart

next-app 為自定義名稱

```
helm install next-app ./nextChart
```

## Step 7

本機測試

```
kubectl port-forward svc/next-app-service 51022:51022
```

啟動瀏覽器 http://localhost:51022/
看到 NEXT.js logo 表示正常啟用

## Uninstall helm-chart

```
helm uninstall next-app
```

## 比較使用 Node express 做動態壓縮效果

透過 root 層 server.js 啟動 standalone server.js 3001 port
並且在 root server.js 執行預壓縮
最後透過 3000 port proxy 到 3001

執行

```
node server.js
```

查看未壓縮結果 localhost:3001
查看動態壓縮結果 localhost:3000

## 隨便新增
