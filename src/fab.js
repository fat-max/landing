export function setupFab(element) {
  element.innerHTML += `
  <div class="fab">
    <!-- a focusable div with tabindex is necessary to work on all browsers. role="button" is necessary for accessibility -->
    <div tabindex="0" role="button" class="btn btn-lg btn-circle btn-secondary">
      <svg
        aria-label="New"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="2"
        stroke="currentColor"
        class="size-6"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    </div>
    <button class="fab-main-action btn btn-circle btn-lg">C</button>

    <a role="button" class="btn btn-lg btn-circle" href="https://github.com/fat-max" target="_blank">
      <svg
        aria-label="Github"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-6 fill-current"
      >
        <!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
        <path d="M202.1 328.7c0 20.9-10.9 55.1-36.7 55.1s-36.7-34.2-36.7-55.1 10.9-55.1 36.7-55.1 36.7 34.2 36.7 55.1zM496 278.2c0 31.9-3.2 65.7-17.5 95-37.9 76.6-142.1 74.8-216.7 74.8-75.8 0-186.2 2.7-225.6-74.8-14.6-29-20.2-63.1-20.2-95 0-41.9 13.9-81.5 41.5-113.6-5.2-15.8-7.7-32.4-7.7-48.8 0-21.5 4.9-32.3 14.6-51.8 45.3 0 74.3 9 108.8 36 29-6.9 58.8-10 88.7-10 27 0 54.2 2.9 80.4 9.2 34-26.7 63-35.2 107.8-35.2 9.8 19.5 14.6 30.3 14.6 51.8 0 16.4-2.6 32.7-7.7 48.2 27.5 32.4 39 72.3 39 114.2zm-64.3 50.5c0-43.9-26.7-82.6-73.5-82.6-18.9 0-37 3.4-56 6-14.9 2.3-29.8 3.2-45.1 3.2-15.2 0-30.1-.9-45.1-3.2-18.7-2.6-37-6-56-6-46.8 0-73.5 38.7-73.5 82.6 0 87.8 80.4 101.3 150.4 101.3l48.2 0c70.3 0 150.6-13.4 150.6-101.3zm-82.6-55.1c-25.8 0-36.7 34.2-36.7 55.1s10.9 55.1 36.7 55.1 36.7-34.2 36.7-55.1-10.9-55.1-36.7-55.1z"/>
      </svg>
    </a>
    <a role="button" class="btn btn-lg btn-circle" href="https://www.linkedin.com/in/max-levin-4a8084226" target="_blank">
      <svg
        aria-label="LinkedIn"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 640"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-6 fill-current"
      >
        <!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
        <path d="M196.3 512L103.4 512L103.4 212.9L196.3 212.9L196.3 512zM149.8 172.1C120.1 172.1 96 147.5 96 117.8C96 103.5 101.7 89.9 111.8 79.8C121.9 69.7 135.6 64 149.8 64C164 64 177.7 69.7 187.8 79.8C197.9 89.9 203.6 103.6 203.6 117.8C203.6 147.5 179.5 172.1 149.8 172.1zM543.9 512L451.2 512L451.2 366.4C451.2 331.7 450.5 287.2 402.9 287.2C354.6 287.2 347.2 324.9 347.2 363.9L347.2 512L254.4 512L254.4 212.9L343.5 212.9L343.5 253.7L344.8 253.7C357.2 230.2 387.5 205.4 432.7 205.4C526.7 205.4 544 267.3 544 347.7L544 512L543.9 512z"/>
      </svg>
    </a>
    <a role="button" class="btn btn-lg btn-circle" href="https://www.youtube.com/@xmaxlev" target="_blank">
      <svg
        aria-label="Youtube"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 640"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-6 fill-current"
      >
        <!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
        <path d="M581.7 188.1C575.5 164.4 556.9 145.8 533.4 139.5C490.9 128 320.1 128 320.1 128C320.1 128 149.3 128 106.7 139.5C83.2 145.8 64.7 164.4 58.4 188.1C47 231 47 320.4 47 320.4C47 320.4 47 409.8 58.4 452.7C64.7 476.3 83.2 494.2 106.7 500.5C149.3 512 320.1 512 320.1 512C320.1 512 490.9 512 533.5 500.5C557 494.2 575.5 476.3 581.8 452.7C593.2 409.8 593.2 320.4 593.2 320.4C593.2 320.4 593.2 231 581.8 188.1zM264.2 401.6L264.2 239.2L406.9 320.4L264.2 401.6z"/>
      </svg>
    </a>
    <a role="button" class="btn btn-lg btn-circle" href="https://pyro.fatmax.se">
      <svg
        aria-label="Fyrverkerier"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 640"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-6 fill-current"
      >
        <!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
        <path d="M320 32C333.3 32 344 42.7 344 56L344 104C344 117.3 333.3 128 320 128C306.7 128 296 117.3 296 104L296 56C296 42.7 306.7 32 320 32zM320 192C332.4 192 342.7 201.4 343.9 213.7L357.4 355.6L531.6 75.3C538.3 64.6 552.1 60.8 563.3 66.8C574.5 72.8 579.1 86.3 573.9 97.8L436.8 402.6C439 404.9 441.1 407.3 443.1 409.7L540.3 355C550.8 349.1 563.9 351.9 571.2 361.4C578.5 370.9 577.5 384.4 569 392.9L482 479.9L410.6 479.9C397.4 442.6 361.9 415.9 320.1 415.9C278.3 415.9 242.7 442.6 229.6 479.9L150 479.9L74.5 427.6C64.6 421 61.2 408.1 66.4 397.5C71.6 386.9 83.8 381.6 95.1 385.1L192.3 415.5C195.3 411.6 198.4 407.9 201.7 404.2L139.4 300.3C133.3 290.2 135.5 277.2 144.5 269.6C153.5 262 166.7 262.1 175.6 269.7L278 357.6C279.5 357.2 281 356.8 282.5 356.5L296.1 213.8C297.3 201.5 307.6 192.1 320 192.1zM96 528L552 528C565.3 528 576 538.7 576 552C576 565.3 565.3 576 552 576L88 576C74.7 576 64 565.3 64 552C64 538.7 74.7 528 88 528L96 528z"/>
      </svg>
    </a>
    <label role="button" class="swap btn btn-lg btn-circle">
      <input id="notes" type="checkbox" value="notes" />
      <svg
        aria-label="Todo"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 640"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-6 fill-current"
      >
        <!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
        <path d="M377.9 130.8C388.3 116.5 385.1 96.5 370.8 86.1C356.5 75.7 336.5 78.9 326.1 93.2L220.1 238.9L182.6 201.4C170.1 188.9 149.8 188.9 137.3 201.4C124.8 213.9 124.8 234.2 137.3 246.7L201.3 310.7C207.9 317.3 217.1 320.7 226.4 320C235.7 319.3 244.3 314.5 249.8 306.9L377.8 130.9zM505.9 266.8C516.3 252.5 513.1 232.5 498.8 222.1C484.5 211.7 464.5 214.9 454.1 229.2L284.1 462.9L214.6 393.4C202.1 380.9 181.8 380.9 169.3 393.4C156.8 405.9 156.8 426.2 169.3 438.7L265.3 534.7C271.9 541.3 281.1 544.7 290.4 544C299.7 543.3 308.3 538.5 313.8 530.9L505.8 266.9z"/>
      </svg>
    </label>
    <label role="button" class="swap swap-rotate btn btn-lg btn-circle">
      <input type="checkbox" class="theme-controller" value="light" />

      <!-- sun icon -->
      <svg
        class="swap-off fill-current size-6"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24">
        <path
          d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
      </svg>

      <!-- moon icon -->
      <svg
        class="swap-on fill-current"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24">
        <path
          d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
      </svg>
    </label>
    <a role="button" class="btn btn-lg btn-circle" href="mailto:max@example.com">
      <svg
        aria-label="Mail"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-5 fill-current"
      >
        <!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 64c-26.5 0-48 21.5-48 48 0 15.1 7.1 29.3 19.2 38.4l208 156c17.1 12.8 40.5 12.8 57.6 0l208-156c12.1-9.1 19.2-23.3 19.2-38.4 0-26.5-21.5-48-48-48L48 64zM0 196L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-188-198.4 148.8c-34.1 25.6-81.1 25.6-115.2 0L0 196z"/>
      </svg>
    </a>
  </div>
  `
}

