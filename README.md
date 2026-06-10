# Vahid-dev Portfolio Saytı

Bu layihə Node.js backend, React frontend, dark mode, live chat bot, əlaqə formu, responsive pixel-art dizayn və rol əsaslı admin paneli olan portfolio saytıdır.

## Run

```bash
node server.js
```

Sonra açın:

```text
http://localhost:4000
```

## Admin Girişi

Admin keçidi ziyarətçilərə görünmür. Panelə yalnız birbaşa linklə daxil olun:

```text
http://localhost:4000/admin
```

Demo hesablar:

- Superadmin: `super123`
- Admin: `admin123`

## Rol Qaydaları

- Admin əlaqə formu mesajlarını görə və cavablandıra bilər.
- Admin live chat mesajlarını görə və cavablandıra bilər.
- Superadmin Admin icazələrinin hamısını edə bilir.
- Superadmin əlavə olaraq mesaj/chat statuslarını və səhifədəki bütün mətnləri dəyişə bilir.

## Stack

- Backend: Node.js HTTP server, API routes və JSON data storage.
- Frontend: HTML, CSS, JavaScript, React, Bootstrap və Tailwind CSS.
- Xususiyyetler: pixel-art responsive dizayn, dark mode, portfolio bolmeleri, FAQ, elaqe formu, live chat bot, admin panel, session auth, rol icazeleri.
- Superadmin `Section/CV/Dizayn` bolmesinden sehifenin section-larini, layiheleri, CV-ni, tecrube/tehsil hisselerini, bacariqlari, bot cavablarini ve dizayn secimlerini redakte ede bilir.
- Admin dashboard-da umumi giris ve unikal ziyaretci sayi gorunur.
- HR-lar sehifede CV penceresini aça, CV PDF yukleye ve C# desktop app source paketini endire biler.
