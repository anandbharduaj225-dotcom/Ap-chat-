AP CHAT - Anand aur Bibi Ji ke liye
===================================

Yeh ek installable Android-style web app starter hai. Design aur login/chat screen ka code bana hua hai,
lekin real-time chat chalane ke liye aapko apna Firebase project connect karna hoga.
Abhi app live/online publish nahi hua hai aur APK bhi generate nahi hua hai.

ZAROORI SETUP
1. https://console.firebase.google.com/ par Google account se Firebase project banayein.
2. Project mein Authentication > Sign-in method > Email/Password enable karein.
3. Authentication > Users mein do users manually banayein:
   - Email: anand@apchat.local (Anand ka apna strong password)
   - Email: bibiji@apchat.local (Bibi Ji ka alag strong password)
   Dono passwords private rakhein. Kisi ko chat mein na bhejein.
4. Aapka Web App Firebase config app.js mein pehle se jod diya gaya hai. Agar Firebase project ki config badle,
   to app.js ke firebaseConfig ko update karein.
5. Authentication Users list se dono accounts ke UID copy karein aur firestore.rules mein
   PASTE_ANAND_UID aur PASTE_BIBI_UID replace karein.
6. Firestore Database create karein, Rules tab mein firestore.rules ka content paste karke Publish karein.
7. App ko HTTPS hosting par deploy karein (Firebase Hosting recommended). Local file ko seedha kholne se
   module imports/service worker sahi tarah kaam nahi karenge.
8. Hosting URL Android Chrome mein kholein > menu (⋮) > Add to Home screen / Install app.

SECURITY NOTE
- Firebase accounts ko manually create karein; app mein public sign-up nahi hai.
- Firestore rules mein sirf dono actual UIDs hone chahiye. Placeholder UIDs ke saath app access nahi karega.
- Firebase config browser mein visible hota hai; isliye security Firestore rules aur Authentication par depend karti hai.
- Strong, unique passwords rakhein. OTP ya password kisi ke saath share na karein.
- Yeh starter text chat deta hai. Photo, voice note, calling aur end-to-end encryption abhi included nahi hain.

Agar aap Firebase setup ke screenshots bhejenge, main agla step guide kar dunga.
