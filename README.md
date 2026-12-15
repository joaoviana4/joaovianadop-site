# joaovianadop.com

Portfolio de João Viana — Director of Photography & Director.

Images: for each project keep `assets/covers/<slug>.jpg` (full, used for the video poster),
`assets/thumbs/<slug>.jpg` (960px wide, grid), `assets/stills/<slug>/NN.jpg` (full, lightbox)
`assets/stills/<slug>/m/NN.jpg` (760px tall, sliding carousel) and `assets/stills/<slug>/s/NN.jpg` (360px tall, homepage rows).
The homepage rows load `s/NN.webp` (falls back to the .jpg if it is missing): after adding stills run `python3 _src/tools/towebp.py`.
The big images stay JPG on purpose: WebP only makes them lighter by smoothing the film grain.
