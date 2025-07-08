'use client';
import { useEffect } from 'react';

const EasterEgg = () => {
  useEffect(() => {
    console.log(`%c
+--------------------------------------------------------------+
|                                                               |
|   ███╗   ██╗███████╗██████╗ ██████╗ ██╗██╗  ██╗               |
|   ████╗  ██║██╔════╝██╔══██╗██╔══██╗██║╚██╗██╔╝               |
|   ██╔██╗ ██║█████╗  ██║  ██║██████╔╝██║ ╚███╔╝                |
|   ██║╚██╗██║██╔══╝  ██║  ██║██╔═══╝ ██║ ██╔██╗                |
|   ██║ ╚████║███████╗██████╔╝██║     ██║██╔╝ ██╗               |
|   ╚═╝  ╚═══╝╚══════╝╚═════╝ ╚═╝     ╚═╝╚═╝  ╚═╝               |
|                                                               |
|   👨‍💻 Hardik Jain                                              |
|   🔗 Portfolio: https://portfolio-psi-gold-50.vercel.app/about|
|   🐙 GitHub:    https://github.com/creepolite                 |
|                                                              |
|   💡 Try hardik.sayHi(), hardik.showTip(), hardik.asciiArt()  |
|      or hardik.openPortfolio() in the browser console!        |
|                                                              |
|   CREEPOLITE 🐧 (Tux the Penguin)                            | 
|     .--.                                                     |
|    |o_o |                                                    |
|    |:_/ |                                                    |
|   //   \\ \\                                                 |
|  (|     | )                                                  |
| /'\\_   _/\\'\\                                              |
| \\___)=(___/                                                 |
+--------------------------------------------------------------+
`, 'color: #facc15; background: #1e293b; font-family: monospace; font-weight: bold;');

    (window as any).hardik = {
      sayHi: () =>
        console.log('%c👋 Hello from Hardik!\nThanks for visiting. Check out my GitHub and Portfolio!', 'color: #3b82f6; font-size: 14px; font-weight: bold;'),

      showTip: () =>
        console.log('%c💡 Tip: Stay curious and keep building. Every bug is a chance to learn something new!', 'color: #10b981; font-size: 14px; font-style: italic;'),

      asciiArt: () =>
        console.log(`%c
🌟 ASCII Art Time!
    .-''''-.
   / .--.  \\
  / /    \\  \\
  | |    |  |
  | |.-""-. |
 ///\`.::::.\`\\
||| ::/  \\:: ;
||; ::\\__/:: ;
 \\\\\\ '::::' /
  \\\\.-'''-. /
   '-....-' 
`, 'color: #f472b6; font-family: monospace; font-size: 12px;'),

      openPortfolio: () =>
        window.open('https://portfolio-psi-gold-50.vercel.app/about', '_blank'),
    };
  }, []);

  return null;
};

export default EasterEgg; 
