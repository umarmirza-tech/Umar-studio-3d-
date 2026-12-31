UMAR STUDIO — UPDATED PROJECT

Is ZIP mein:
- Clothing Store ke 6 alag product photos add ki gayi hain.
- Clothing Store ke hero section mein boutique ki dono supplied photos hain.
- Dental demo mein supplied clinic photos hain.
- Baaki 6 demo pages aur main portfolio project files included hain.

ANDROID / TERMUX SE UPDATE KARNE KE STEPS
1) ZIP ko phone ke Download folder mein download karo.
2) Termux kholo aur ye commands chalao:

termux-setup-storage
cp /sdcard/Download/UMAR-STUDIO-UPDATED.zip ~/
cd ~
unzip -o UMAR-STUDIO-UPDATED.zip -d ~/

3) Apne existing project folder mein updated files copy karo:

cp -r ~/UMAR-STUDIO/. ~/umar-studio-project/
cd ~/umar-studio-project

4) GitHub par update bhejo:

git add -A
git commit -m "Update clothing and dental demo images"
git push

Agar commit par 'nothing to commit' aaye, to git push chalao.

5) Netlify mein purane connected project ko hi rehne do. GitHub push ke baad Deploys tab kholo; auto deploy start hona chahiye. Deploy successful hone par purani website URL refresh karke check karo.

IMPORTANT:
- GitHub token chat mein ya kisi ko share mat karna. Agar git push password maange, GitHub username ke baad password field mein apna naya Personal Access Token paste karo. Token screen par type hota hua nahi dikhega.
- Agar Netlify build fail ho, Deploys mein latest failed deploy ka log copy karke help lo. Publish/build settings ko bina zarurat change mat karna.
- Ye project source files ka updated package hai. Is environment mein npm install network timeout hua, isliye production build ko successful test kehna sahi nahi hoga.
