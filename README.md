# 雲林科技大學資訊管理系專題成果報告

展示資訊管理系學生專題成果，包含後台管理介面。

## 環境需求

- PHP `^7.1.3`（搭配 Laravel `5.7.*`）
- Composer
- Node.js 與 npm
- MySQL（或相容資料庫）

## 安裝與環境設定

### 1. 取得專案並安裝依賴

```bash
git clone <repository-url>
cd yuntech_impj
composer install
npm install
```

### 2. 建立並設定 `.env`

```bash
cp .env.example .env
```

編輯 `.env`，依實際環境修改以下項目：

```env
APP_URL=http://localhost

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=你的資料庫名稱
DB_USERNAME=你的資料庫帳號
DB_PASSWORD=你的資料庫密碼
```

### 3. 產生金鑰並執行資料庫遷移

```bash
php artisan key:generate
php artisan jwt:secret
php artisan migrate
```

### 4. 建立必要的執行期目錄（若尚未存在）

由於 `storage/` 快取、紀錄與 `bootstrap/cache/` 未納入版控，首次部署時請確認以下目錄存在並具備寫入權限：

- `bootstrap/cache`
- `storage/framework/cache`
- `storage/framework/sessions`
- `storage/framework/views`
- `storage/logs`
- `public/upload/project`

### 5. 前端 API 網址與資源編譯

視部署環境調整 `resources/js/api/config/config.js` 中的 API 伺服器網址，接著編譯前端資源：

```bash
# 開發環境
npm run dev

# 監聽變更
npm run watch

# 正式環境
npm run prod
```

### 6. 啟動本機開發伺服器

```bash
php artisan serve
```

啟動後於瀏覽器開啟 `http://127.0.0.1:8000` 即可使用。
