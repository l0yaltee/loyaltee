---
title: RingCentral’ni IlvolAI’ga ulash
description: IlvolAI RingCentral qo‘ng‘irog‘iga qachon javob berganingizni va qachon go‘shakni qo‘yganingizni sezsin va qo‘ng‘iroqni o‘zi yozib olsin. Taxminan 10 daqiqa, qadamma-qadam.
order: 1
updated: 2026-12-02
for: Dispetcherlar va RingCentral administratoringiz
hero: ../assets/ringcentral/hero.png
heroAlt: Tovush to‘lqini ustida RingCentral va IlvolAI nomlari
---

## Bu nima beradi

Ulangandan so‘ng IlvolAI RingCentral qo‘ng‘irog‘iga qachon **javob berganingizni** va qachon **go‘shakni qo‘yganingizni** ko‘radi va yozishni o‘zi boshlab, o‘zi to‘xtatadi. Endi mikrofon tugmasini bosishingiz shart emas.

IlvolAI qo‘ng‘iroq haqida faqat ikki narsani biladi: **qachon boshlanib, qachon tugaganini** va **kim qo‘ng‘iroq qilayotganini**, ya’ni qo‘ng‘iroq qiluvchining raqamini va RingCentral’da bo‘lsa, caller ID nomini. U RingCentral’dan qo‘ng‘iroq ovozini hech qachon olmaydi. Ovoz avvalgidek o‘z kompyuteringizda yozib olinadi.

> [!NOTE] Qaysi tariflarda bor
> RingCentral integratsiyasi **Pro**, **Max** va **Team** tariflarida bor. Boshqa tariflarda IlvolAI sozlash shakli o‘rniga integratsiya kiritilgan tariflarni ko‘rsatadi. Istalgan qo‘ng‘iroqni baribir mikrofon yoki tizim ovozi orqali yozib olishingiz mumkin.

Har bir kompaniya o‘zining kichik **shaxsiy RingCentral ilovasi** orqali ulanadi. Undan faqat sizning kompaniyangiz hisobi foydalana oladi, shuning uchun qo‘ng‘iroqlaringizga boshqa hech kim kira olmaydi.

Sozlash uch qismdan iborat:

1. **1-qism**ni kompaniyada bir marta RingCentral administratori bajaradi.
2. **2-qism**ni har bir dispetcher bajaradi.
3. **3-qism**ni har bir dispetcher IlvolAI’da bajaradi.

> [!NOTE] Siz ham administrator, ham dispetchermisiz?
> Unda uchala qismni o‘zingiz, tartib bilan bajaring.

## 1-qism: RingCentral administratori (kompaniyada bir marta)

Buni kompaniyada faqat bitta kishi bajaradi. Oxirida u **Client ID** va **Client Secret**ni dispetcherlarga beradi.

1. [developers.ringcentral.com](https://developers.ringcentral.com) saytiga kiring va odatdagi RingCentral login va parolingiz bilan tizimga kiring.

2. **Console**ni, so‘ng **Apps**ni oching va **Register App** (ilovani ro‘yxatdan o‘tkazish) tugmasini bosing. **REST API App**ni tanlang.

   ![RingCentral Developer Console’dagi Register App tugmasi](../assets/ringcentral/01-register-app.png)

   > [!TIP] Register App tugmasi bosilmayaptimi?
   > Foydalanuvchingizda **Developer Portal Access** ruxsati bor rol bo‘lishi kerak. RingCentral **Admin Portal**ida **Users**, so‘ng **Roles** bo‘limiga o‘ting va shu ruxsatni rolingizga qo‘shing (yoki hisob egasidan buni qilishni so‘rang). Keyin tizimga qaytadan kiring.

3. Ilovaga nom va qisqa tavsif bering. So‘ng **Auth** bo‘limida **JWT auth flow**ni tanlang.

   ![Auth bo‘limida JWT auth flow tanlangan](../assets/ringcentral/02-auth-and-access.png)

4. **Security** bo‘limidagi **Application Scopes**ga **Call Control** va **WebSocket Subscriptions**ni qo‘shing. Boshqa hech narsa qo‘shmang. Uning ostida **This app is private** variantini tanlang (ilova faqat o‘z RingCentral hisobingiz ma’lumotlari bilan ishlaydi). Keyin **Create** tugmasini bosing.

   > [!WARNING] "Webhook Subscriptions" emas
   > **WebSocket** Subscriptions’ni tanlang, Webhook Subscriptions’ni emas. Ikkala nom deyarli bir xil ko‘rinadi va ularni adashtirish eng ko‘p uchraydigan xato. Noto‘g‘risini tanlasangiz, IlvolAI ulanmaydi va ilovada WebSocket Subscriptions yo‘qligini aytadi.

   ![Application Scopes’da faqat Call Control va WebSocket Subscriptions, ilova shaxsiy qilib belgilangan](../assets/ringcentral/03-permissions.png)

5. Ilova o‘zining **Dashboard** sahifasida ochiladi. **Credentials** bo‘limidan **Client ID**ni nusxalang, so‘ng **Client Secret** yonidagi **Click to see** tugmasini bosib, uni ham nusxalang. Ikkalasini dispetcherlarga shaxsan yuboring ([Kalitlaringizni xavfsiz saqlang](#kalitlaringizni-xavfsiz-saqlang) bo‘limiga qarang).

   ![Ilova Dashboard sahifasidagi Credentials paneli, Client ID va Client Secret bilan](../assets/ringcentral/04-credentials-tab.png)

## 2-qism: Har bir dispetcher

Har bir dispetcher o‘zining shaxsiy kalitini yaratadi, u **JWT** deb ataladi. U IlvolAI’ga faqat sizning qo‘ng‘iroqlaringiz bilan ishlashga ruxsat beradi.

1. [developers.ringcentral.com](https://developers.ringcentral.com) saytiga kiring va tizimga kiring. Yuqori o‘ng burchakdagi **profilingiz**ni, so‘ng **Credentials**ni bosing, keyin **Create JWT** tugmasini bosing.

   ![Create JWT shakli, Client ID orqali bitta ilova bilan cheklangan](../assets/ringcentral/05-create-jwt.png)

2. Unga **Label** (istalgan nom, masalan, "IlvolAI") bering. **Only specific apps of my choice** belgisini qo‘ying, administrator bergan ilovaning **Client ID**sini joylashtiring va **Add App** tugmasini bosing.

3. JWT muddati tugamasligi uchun **Expiration Date**ni bo‘sh qoldiring yoki ancha uzoq sanani tanlang. Shunda buni har necha haftada qaytadan qilishingiz shart bo‘lmaydi.

4. **Create** tugmasini bosing va **JWT’ni nusxalang**.

> [!WARNING] JWT faqat bir marta ko‘rsatiladi
> Agar uni nusxalamasdan sahifani yopsangiz, uni qayta ko‘ra olmaysiz. Shunchaki yangisini yarating.

## 3-qism: IlvolAI’da

1. IlvolAI’ni oching va **Settings** (sozlamalar), so‘ng **RingCentral** bo‘limiga o‘ting.

2. **Client ID**, **Client Secret** va **JWT**ingizni uchta maydonga joylashtiring.

3. **Connect** tugmasini bosing. Bir oz o‘tib, ichki raqamingiz bilan **Connected to RingCentral** yozuvi chiqadi va belgi **Live** holatiga o‘tadi.

   ![IlvolAI Settings’da RingCentral ulangan, Live belgisi bilan](../assets/ringcentral/06-ilvolai-connected.png)

4. Qo‘ng‘iroqqa javob berganingizda IlvolAI nima qilishini tanlang:

   - **Ask** har safar kichik "Record this call?" (qo‘ng‘iroq yozib olinsinmi?) oynasini ko‘rsatadi.
   - **Always** javob bergan har bir qo‘ng‘irog‘ingizni so‘ramasdan yozib oladi.
   - **Off** hech narsa qilmaydi. Ulanish saqlanadi, lekin yozishni qo‘lda boshlaysiz.

## Qanday o‘chiriladi

- IlvolAI’da **Settings**, so‘ng **RingCentral** bo‘limini oching va **Disconnect** tugmasini bosing.
- To‘liq ishonch hosil qilish uchun JWT’ni ham o‘chiring: developers.ringcentral.com saytida **profilingiz**ni, so‘ng **Credentials**ni oching va uni o‘chiring. Bu IlvolAI yopiq bo‘lsa ham, uni **darhol** o‘chiradi.

## Nima xato ketishi mumkin

IlvolAI ko‘rsatgan xabarni toping va yonidagi yechimga amal qiling.

| IlvolAI nima deydi | Nima qilish kerak |
| --- | --- |
| "RingCentral doesn't recognise this Client ID and Client Secret" | Ikkalasini ilovaning Dashboard sahifasidagi Credentials bo‘limidan qaytadan nusxalang. Oldida yoki ortida bo‘sh joy qolmaganiga ishonch hosil qiling. |
| "RingCentral didn't accept this JWT" | Yangi JWT yarating va uni **to‘liq** joylashtiring. U juda uzun, shuning uchun hech narsa kesilib qolmaganini tekshiring. |
| JWT muddati tugagan | Yangi JWT yarating (2-qism) va uni joylashtiring. Keyingi safar muddat sanasini bo‘sh qoldiring yoki ancha uzoq sanani tanlang. |
| JWT boshqa ilova uchun yaratilgan | Yangi JWT yarating va unda shu ilovaning Client ID’si bilan **Only specific apps of my choice**ni tanlang. |
| Ilova JWT uchun sozlanmagan | Administratordan ilovani ochib, **Auth**ni **JWT auth flow**ga o‘zgartirishni so‘rang. |
| Ilovada **Call Control** yo‘q | Administratordan **Call Control** ruxsatini qo‘shishni so‘rang. |
| Ilovada **WebSocket Subscriptions** yo‘q | Administratordan **WebSocket Subscriptions**ni qo‘shishni so‘rang. Webhook Subscriptions emas. |
| "Couldn't reach RingCentral" | Internet aloqangizni tekshiring. Boshqa saytlar ochilsa, administratordan RingCentral sozlamalaridagi server manzilini tekshirishni so‘rang. |

Administrator ilovada biror narsani o‘zgartirgandan so‘ng, IlvolAI’da **Connect** tugmasini yana bir bor bosing.

## Kalitlaringizni xavfsiz saqlang

**Client Secret** va **JWT** paroldek gap.

- Ularni hech qachon guruh chatiga, ko‘p kishiga yuboriladigan emailga yoki skrinshotga joylamang. Avval ularni xiralashtiring.
- Ularni har safar bitta odamga, shaxsan yuboring.
- IlvolAI ularni oddiy faylda emas, Windows’ning xavfsiz omborida (**Credential Manager**) saqlaydi.
- Agar RingCentral **username and password** (login va parol) so‘ragan oyna chiqsa, **Cancel** tugmasini bosing. IlvolAI’ga bu hech qachon kerak emas.
