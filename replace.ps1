 = [System.IO.File]::ReadAllText('index.html')
 = '(?s)<div class=\ loader\ id=\loader\.*?alt=\SIPR\[^>]*>\s*</div>\s*</div>'
 = '  <div class=\brand-loader\ id=\loader\ role=\status\ aria-live=\polite\ aria-label=\Loading SIPR\>
    <div class=\brand-loader__glow\ id=\brandGlow\></div>
    <div class=\brand-loader__dust\ id=\brandDust\></div>
    <div class=\brand-loader__steam-wrap\ id=\loaderSteam\>
      <svg viewBox=\0 0 100 100\ class=\steam-svg\>
        <path d=\M30 100\" class=\"steam-svg\">
 <path d=\"M30,80 Q25,50 35,20 T30,5\" class=\"steam-path path-1\ />
        <path d=\M50 path-1\" />
 <path d=\"M50,85 Q55,55 45,25 T55,5\" class=\"steam-path path-2\ />
        <path d=\M70 path-2\" />
 <path d=\"M70,80 Q65,50 75,20 T70,5\" class=\"steam-path path-3\ />
      </svg>
    </div>
    <div class=\brand-loader__logo-wrap\ id=\brandLogoGroup\>
      <div class=\brand-loader__letters\>
        <img class=\brand-letter letter-s\ src=\s.svg\ alt=\S\ />
        <div class=\brand-cup-container\>
          <img class=\brand-letter letter-cup\ src=\glass.svg\ alt=\I\ />
          <img class=\brand-letter letter-drop\ src=\drop.svg\ alt=\Coffee Splash Drop\ />
        </div>
        <img class=\brand-letter letter-p\ src=\p.svg\ alt=\P\ />
        <img class=\brand-letter letter-r\ src=\r.svg\ alt=\R\ />
      </div>
      <div class=\brand-loader__tagline\>
        <img src=\tagline.svg\ alt=\SIP DEEP . DISCOVER SILENCE\ />
      </div>
    </div>
  </div>'
 =  -replace , 
[System.IO.File]::WriteAllText('index.html', )