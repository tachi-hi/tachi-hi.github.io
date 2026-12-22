---
layout: layout
title: Publications
body_class: publications
custom_js:
  - js/publications.js
---

{% assign repository = site.github.repository_nwo | default: 'tachi-hi/tachi-hi.github.io' %}
{% assign revision = site.github.build_revision | default: 'main' %}
{% capture arxiv_icon %}<i class="ai ai-arxiv" aria-hidden="true"></i>{% endcapture %}
{% capture rg_icon %}<i class="fa-brands fa-researchgate" aria-hidden="true"></i>{% endcapture %}
{% capture github_icon %}<i class="fa-brands fa-github" aria-hidden="true"></i>{% endcapture %}
{% capture hf_icon %}<span aria-hidden="true">🤗</span>{% endcapture %}
{% capture pdf_icon %}<i class="fa-solid fa-file-pdf" aria-hidden="true"></i>{% endcapture %}
{% capture index_icon %}<i class="fa-solid fa-list-ul" aria-hidden="true"></i>{% endcapture %}
{% capture program_icon %}<i class="fa-regular fa-calendar-days" aria-hidden="true"></i>{% endcapture %}
{% capture ieee_icon %}<i class="ai ai-ieee" aria-hidden="true"></i>{% endcapture %}
{% capture audio_icon %}<i class="fa-solid fa-headphones" aria-hidden="true"></i>{% endcapture %}
{% capture slides_icon %}<i class="fa-solid fa-file-powerpoint" aria-hidden="true"></i>{% endcapture %}
{% capture poster_icon %}<i class="fa-solid fa-image" aria-hidden="true"></i>{% endcapture %}
{% capture video_icon %}<i class="fa-solid fa-video" aria-hidden="true"></i>{% endcapture %}
{% capture book_icon %}<i class="fa-solid fa-book-open" aria-hidden="true"></i>{% endcapture %}
<nav class="publication-nav" aria-label="Research">
  <a href="index.html">← Back</a>
  <a href="https://tachi-hi.github.io/research/">My Research Materials</a>
</nav>
<div class="publication-heading">
  <h1 id="publications">Publications</h1>
  <time id="publication-updated" hidden
    data-commits-url="https://api.github.com/repos/{{ repository }}/commits?sha={{ revision }}&amp;path={{ page.path }}&amp;per_page=1"></time>
</div>

> **Note:**
> This page is periodically updated using information retrieved by generative AI and may not reflect the most recent publications.
> For the authoritative and up-to-date list, please refer to
> [Google Scholar](https://scholar.google.co.jp/citations?user=wAXtttwAAAAJ),
> [Researchmap](https://researchmap.jp/tachi-hi/),
> [ORCID](https://orcid.org/0000-0001-5162-1294),
> [Semantic Scholar](https://www.semanticscholar.org/author/Hideyuki-Tachibana/29876981), or
> [dblp](https://dblp.org/pid/20/8053.html).

## Journal
1. Tsuyoshi Okita, Satoru Katsumata, Hirokazu Kiyomaru, Takashi Kodama, Ryo Takahashi, **Hideyuki Tachibana**, Kouta Nakayama, Yusuke Miyao, Chaoran Liu,
**"NLP2026 Workshop: Fine-Tuning and Evaluation for Large Language Models II,"**
*Journal of Natural Language Processing*, Vol. 33, No. 2, pp. 1081-1089, Jun. 2026. *(Invited article, non-refereed, in Japanese)*
   + 大北剛, 勝又智, 清丸寛一, 児玉貴志, 高橋諒, **橘秀幸**, 中山功太, 宮尾祐介, 劉超然, **"NLP2026 併設ワークショップ第2回「大規模言語モデルのファインチューニング技術と評価」"**, *自然言語処理*, Vol. 33, No. 2, pp. 1081-1089, 2026年6月（招待記事・査読なし）
[[{{ pdf_icon }} J-STAGE]](https://doi.org/10.5715/jnlp.33.1081)
[[{{ program_icon }} Workshop]](https://llm-jp.github.io/tuning-competition/2026/workshop.html)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1390027111205305984)

1. **Hideyuki Tachibana**, Yu Mizuno, Nobutaka Ono, Shigeki Sagayama,
**"A Real-time Audio-to-audio Karaoke Generation System for Monaural Recordings Based on Singing Voice Suppression and Key Conversion Techniques"**, Journal of Information Processing, Vol. 24, No. 3, pp. 470--482, May. 2016 *IF : n/a*
... [[{{ pdf_icon }} J-STAGE]](https://doi.org/10.2197/ipsjjip.24.470)
[[{{ pdf_icon }} IPSJ]](https://ipsj.ixsq.nii.ac.jp/records/160365)
[[{{ video_icon }} IPSJ video demo]](https://ipsj.ixsq.nii.ac.jp/records/242333)
[[{{ github_icon }} Euterpe]](https://github.com/tachi-hi/euterpe "GitHub")
[[{{ github_icon }} temperament4fft]](https://github.com/tachi-hi/temperament4fft "GitHub")
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201602290855975397)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1390282680271617664)

1. **Hideyuki Tachibana**, Nobutaka Ono, Hirokazu Kameoka, Shigeki Sagayama,
**"Harmonic Percussive Sound Separation Based on Anisotropic Smoothness of Spectrograms,"**
*IEEE/ACM Trans. Audio, Speech and Language Processing*,
Vol. 22, No. 12, pp. 2059--2073, Dec. 2014. *IF: 2.625*
... [[{{ ieee_icon }} IEEE Xplore]](https://doi.org/10.1109/TASLP.2014.2351131)
[[{{ pdf_icon }} Author's version]](https://tachi-hi.github.io/research/pdf/tachibanaTASLP201412.pdf)
[[{{ github_icon }} HPSS]](https://github.com/tachi-hi/HPSS "GitHub")
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201502285755169432)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1360004235391852928)

1. **Hideyuki Tachibana**, Nobutaka Ono, Shigeki Sagayama,
**"Singing Voice Enhancement in Monaural Music Signals Based on Two-stage Harmonic/Percussive Sound Separation on Multiple Resolution Spectrograms,"**
*IEEE/ACM Trans. Audio, Speech and Language Processing*,
Vol. 22, No. 1, pp. 228--237, Jan., 2014. *IF: 2.625*
... [[{{ ieee_icon }} IEEE Xplore]](https://doi.org/10.1109/TASLP.2013.2287052)
[[{{ pdf_icon }} Author's version]](https://tachi-hi.github.io/research/pdf/tachibanaTASLP201401.pdf)
[[{{ github_icon }} slidingHPSS]](https://github.com/tachi-hi/slidingHPSS "GitHub")
[[{{ github_icon }} py2shpss]](https://github.com/tachi-hi/py2shpss "GitHub")
[[PyPI: py2shpss]](https://pypi.org/project/py2shpss/)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201402299589571263)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1360857692286047872)

1. **Hideyuki Tachibana**, Takafumi Suzuki, Kunihiko Mabuchi,
**"Estimating Isometric Tension of Finger Muscle Using Needle EMG Signals and the Twitch Contraction Model,"**
*IEEJ Trans. Electronics, Information and Systems*,
Vol. 130, No. 2, pp. 254-260, Feb., 2010. *IF: ---* *(in Japanese)*
   + **橘秀幸**, 鈴木隆文, 満渕邦彦, **"針筋電信号と単収縮畳み込みモデルによる手指筋の等尺性収縮時張力の推定"** *電気学会論文誌 C*, Vol. 130, No. 2, pp. 254-260, Feb., 2010.
... [[{{ pdf_icon }} J-STAGE]](https://www.jstage.jst.go.jp/article/ieejeiss/130/2/130_2_254/_article/-char/ja/)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201002218581848739)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1390001204607656192)

## Patents and Patent Applications

1. **橘秀幸**, 堅山耀太郎, 山田尚史, **"アクセント推定装置、およびアクセント推定方法"**,
株式会社PKSHA Technology, 特願2019-226480（2019年12月16日出願）,
[特開2021-096327](https://patents.google.com/patent/JP2021096327A/ja "公開時の名称「アクセント推定装置、アクセント学習装置、アクセント推定方法、および、アクセント学習方法」")（2021年6月24日公開）,
[特許第7526416号](https://patents.google.com/patent/JP7526416B2/ja)（2024年7月24日登録）
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202103019816870023)

1. 小野順貴, 嵯峨山茂樹, **橘秀幸**, **"音響信号における特徴抽出方法及び当該特徴を用いた音響信号の処理方法"**,
国立大学法人東京大学, 特願2011-045895（2011年3月3日出願）,
[特開2012-181475](https://patents.google.com/patent/JP2012181475A/ja)（2012年9月20日公開）
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201203005922886965)

1. 小野順貴, 嵯峨山茂樹, **橘秀幸**, **"音声を含む信号の処理方法及び装置"**,
国立大学法人東京大学, 特願2009-054766（2009年3月9日出願）,
[特開2010-210758](https://patents.google.com/patent/JP2010210758A/ja)（2010年9月24日公開）
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201003078902820596)

## Book
1. **橘秀幸**, 稲原宗能, 髙﨑環, 福地成彦,
**"LLMとハルシネーション ―基礎と対策―"**,
オーム社, 2025年6月
[[{{ book_icon }} オーム社]](https://www.ohmsha.co.jp/book/9784274233616/)
[[<i class="fa-brands fa-amazon" aria-hidden="true"></i> Amazon]](https://www.amazon.co.jp/dp/4274233618)
[[{{ index_icon }} 国立国会図書館サーチ]](https://ndlsearch.ndl.go.jp/books/R100000002-I034145553)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1971993809763724498)

## Doctoral Dissertation
1. **Hideyuki Tachibana**,
**"Music Signal Processing Exploiting Spectral Fluctuation of Singing Voice Using Harmonic/Percussive Sound Separation,"**
The University of Tokyo, Mar. 2014.
[[{{ pdf_icon }} DOI]](https://doi.org/10.15083/00007170)
[[{{ pdf_icon }} UTokyo Repository]](https://repository.dl.itc.u-tokyo.ac.jp/record/7179/files/A30779.pdf)
[[{{ github_icon }} Euterpe]](https://github.com/tachi-hi/euterpe "GitHub")
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1910583860703884160)

## Refereed Conference Papers
1. Miwa Masano, Hirokazu Kiyomaru, Atsushi Keyaki, Kaito Horio, Rei Minamoto, Ribeka Keyaki, Kouta Nakayama, **Hideyuki Tachibana**, Daisuke Kawahara,
**"Constructing a Japanese Verdict Prediction Dataset for Fact-Checking of LLM-Generated Texts,"**
*Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop)*,
pp. 1139-1151, Jul. 2026, San Diego, USA.
[[{{ pdf_icon }} ACL Anthology]](https://aclanthology.org/2026.acl-srw.99/)
[[{{ poster_icon }} Poster]](https://assets.underline.io/lecture/151299/poster_document/377ae4664a9c4d92b9962dd318582a4f.pdf "ACL 2026 SRW, Underline")

1. Miwa Masano, Ribeka Keyaki, Atsushi Keyaki, Rei Minamoto, Kaito Horio, Hirokazu Kiyomaru, Kouta Nakayama, **Hideyuki Tachibana**, Daisuke Kawahara,
**"Constructing a Japanese Claim Decomposition Dataset for Fact-Checking of LLM-Generated Texts,"**
*Proceedings of the Fifteenth Language Resources and Evaluation Conference (LREC 2026)*,
pp. 2362-2375, May 2026, Palma de Mallorca, Spain (hybrid).
[[{{ pdf_icon }} ACL Anthology]](https://aclanthology.org/2026.lrec-1.186/)
[[{{ slides_icon }} Slides]](https://www.lrec-conf.org/proceedings/lrec2026/media/slides/377.pdf)

1. Ha-Thanh Nguyen, **Hideyuki Tachibana**, Chaoran Liu, Qianying Liu, Su Myat Noe, Koichi Takeda, Sadao Kurohashi,
**"BIS Reasoning 1.0: The First Large-Scale Japanese Benchmark for Belief-Inconsistent Syllogistic Reasoning,"**
*Proceedings of the Fifteenth Language Resources and Evaluation Conference (LREC 2026)*,
pp. 2211-2219, May 2026, Palma de Mallorca, Spain (hybrid).
[[{{ pdf_icon }} ACL Anthology]](https://aclanthology.org/2026.lrec-1.173/)
[[{{ arxiv_icon }} arXiv:2506.06955]](https://arxiv.org/abs/2506.06955)
[[{{ poster_icon }} Poster]](https://www.lrec-conf.org/proceedings/lrec2026/media/posters/910.pdf)
[[{{ hf_icon }} Hugging Face Papers]](https://huggingface.co/papers/2506.06955)
[[{{ hf_icon }} Hugging Face Dataset]](https://huggingface.co/datasets/nguyenthanhasia/BIS_Reasoning_v1.0)
[[{{ hf_icon }} Project Page]](https://huggingface.co/spaces/nguyenthanhasia/BIS_Reasoning_v1.0 "Hugging Face Spaces")
[[{{ index_icon }} J-GLOBAL (preprint)]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202502211732555282)

1. Chihiro Yano, Akihiko Fukuchi, Shoko Fukasawa, **Hideyuki Tachibana**, Yotaro Watanabe,
**"Multilingual Sentence-T5: Scalable Sentence Encoders for Multilingual Applications,"**
*LREC-COLING 2024*, pp. 11849-11858, May 2024, Turin, Italy (hybrid).
[[{{ pdf_icon }} ACL Anthology]](https://aclanthology.org/2024.lrec-main.1034/)
[[{{ arxiv_icon }} arXiv:2403.17528]](https://arxiv.org/abs/2403.17528)
[[{{ slides_icon }} Slides]](https://www.lrec-conf.org/proceedings/lrec-coling-2024/media/slides/1113.pdf)
[[{{ hf_icon }} Hugging Face Papers]](https://huggingface.co/papers/2403.17528)
[[{{ hf_icon }} m-ST5]](https://huggingface.co/pkshatech/m-ST5 "Hugging Face Model")
[[{{ index_icon }} J-GLOBAL (preprint)]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202402210550808696)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1360307819151324928)

1. Mocho Go, **Hideyuki Tachibana**,
**"gSwin: Gated MLP Vision Model with Hierarchical Structure of Shifted Window,"**
*Proceedings of 2023 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP 2023),*
pp. 1-5, Jun. 2023, Rhodes, Greece.
[[{{ ieee_icon }} IEEE Xplore]](https://doi.org/10.1109/ICASSP49357.2023.10096453)
[[{{ arxiv_icon }} arXiv:2208.11718]](https://arxiv.org/abs/2208.11718)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202302283275842319)

1. **Hideyuki Tachibana**, Muneyoshi Inahara, Mocho Go, Yotaro Katayama, Yotaro Watanabe,
**"Diffusion Generative Vocoder for Fullband Speech Synthesis Based on Weak Third-order SDE Solver,"**
*Proceedings of INTERSPEECH 2022*, pp. 1641-1645, Sep. 2022, Incheon, South Korea (virtual poster).
[[{{ pdf_icon }} ISCA Archive]](https://www.isca-archive.org/interspeech_2022/tachibana22_interspeech.html)
[[{{ audio_icon }} WaveGRIT (3rd) audio]](https://tachi-hi.github.io/research/is2022/index.html)

1. **Hideyuki Tachibana**,
**"Towards Listening to 10 People Simultaneously: An Efficient Permutation Invariant Training of Audio Source Separation Using Sinkhorn's Algorithm,"**
*Proceedings of 2021 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP 2021),*
pp. 491-495, Jun. 2021, Toronto, Canada (fully virtual).
[[{{ ieee_icon }} IEEE Xplore]](https://doi.org/10.1109/ICASSP39728.2021.9414508)
[[{{ arxiv_icon }} arXiv:2010.11871]](https://arxiv.org/abs/2010.11871)
[[{{ video_icon }} IEEE Video]](https://resourcecenter.ieee.org/conferences/icassp-2021/spsicassp21vid0925)
[[{{ audio_icon }} SinkPIT audio]](https://tachi-hi.github.io/research/sinkpit/sinkpit.html)
[[{{ github_icon }} Asteroid]](https://github.com/asteroid-team/asteroid/blob/master/asteroid/losses/sinkpit_wrapper.py "GitHub: SinkPIT")
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202102211382330517)

1. **Hideyuki Tachibana**, Yotaro Katayama,
**"Accent estimation of Japanese words from their surfaces and romanizations for building large vocabulary accent dictionaries,"**
*Proceedings of 2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP 2020),*
pp. 8059-8063, May 2020, Barcelona, Spain (fully virtual).
[[{{ ieee_icon }} IEEE Xplore]](https://doi.org/10.1109/ICASSP40776.2020.9054081)
[[{{ arxiv_icon }} arXiv:2009.09679]](https://arxiv.org/abs/2009.09679)
[[{{ video_icon }} IEEE Video]](https://resourcecenter.ieee.org/conferences/icassp-2020/spsicassp20vid1635)
[[{{ github_icon }} tdmelodic]](https://github.com/PKSHATechnology-Research/tdmelodic "GitHub")
[[PyPI: tdmelodic]](https://pypi.org/project/tdmelodic/)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202002244090044123)

1. **Hideyuki Tachibana**, Katsuya Uenoyama, Shunsuke Aihara,
**"Efficiently Trainable Text-to-Speech System Based on Deep Convolutional Networks with Guided Attention,"**
*Proceedings of 2018 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP 2018),*
pp. 4784-4788, Apr. 2018, Calgary, Canada.
[[{{ ieee_icon }} IEEE Xplore]](https://doi.org/10.1109/ICASSP.2018.8461829)
[[{{ arxiv_icon }} arXiv:1710.08969]](https://arxiv.org/abs/1710.08969)
[[{{ hf_icon }} Hugging Face Papers]](https://huggingface.co/papers/1710.08969)
[[{{ audio_icon }} DCTTS audio]](https://tachi-hi.github.io/tts_samples/)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201802267504477138)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1363670318262602112)

1. **Hideyuki Tachibana**, Hirokazu Kameoka, Nobutaka Ono, Shigeki Sagayama,
**"Comparative Evaluations of Various Harmonic/Percussive Sound Separation Algorithms Based on Anisotropic Continuity of Spectrogram,"**
*Proceedings of 2012 IEEE International Conference on Acoustics, Speech, and Signal Processing (ICASSP2012),*
pp. 465-468, Mar. 2012, Kyoto, Japan.
[[{{ ieee_icon }} IEEE Xplore]](https://doi.org/10.1109/ICASSP.2012.6287917)
[[{{ pdf_icon }} Author's copy]](https://www.kecl.ntt.co.jp/people/kameoka.hirokazu/publications/Tachibana2012ICASSP03published.pdf "Hirokazu Kameoka, NTT CS Labs")
[[{{ rg_icon }} ResearchGate]](https://www.researchgate.net/publication/261113954_Comparative_evaluations_of_various_harmonicpercussive_sound_separation_algorithms_based_on_anisotropic_continuity_of_spectrogram)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201202271115444183)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1870302168243591168)

1. Ngoc Q. K. Duong, **Hideyuki Tachibana**, Emmanuel Vincent, Nobutaka Ono, Remi Gribonval, Shigeki Sagayama,
**"Multichannel Harmonic and Percussive Component Separation by Joint Modeling of Spatial and Spectral Continuity,"**
*Proceedings of 2011 IEEE International Conference on Acoustics, Speech, and Signal Processing (ICASSP2011),*
pp. 205-208, May 2011, Prague, Czech Republic.
[[{{ ieee_icon }} IEEE Xplore]](https://doi.org/10.1109/ICASSP.2011.5946376)
[[{{ pdf_icon }} HAL]](https://hal.science/inria-00557145)
[[{{ rg_icon }} ResearchGate]](https://www.researchgate.net/publication/48412429_Multichannel_harmonic_and_percussive_component_separation_by_joint_modeling_of_spatial_and_spectral_continuity)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201102222210398824)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1363670318809848192)

1. **Hideyuki Tachibana**, Nobutaka Ono, Shigeki Sagayama,
**"Singing Voice Enhancement for Monaural Music Signals Based on Multiple Time-Frequency Analysis,"**
*Proceedings of InterSinging 2010*, pp. 35-38, Oct. 2010, The University of Tokyo, Tokyo, Japan.
[[{{ pdf_icon }} ISCA Archive]](https://www.isca-archive.org/intersinging_2010/tachibana10b_intersinging.html)
[[{{ rg_icon }} ResearchGate]](https://www.researchgate.net/publication/268265313_Singing_Voice_Enhancement_for_Monaural_Music_Signals_Based_on_Multiple_Time-Frequency_Analysis)

1. **Hideyuki Tachibana**, Takuma Ono, Nobutaka Ono, Shigeki Sagayama,
**"Melody Line Estimation in Homophonic Music Audio Signals Based on Temporal-Variability of Melodic Source,"**
*Proceedings of 2010 IEEE International Conference of Acoustics, Speech, and Signal Processing (ICASSP2010),*
pp. 425-428, Mar. 2010, Dallas, USA.
[[{{ ieee_icon }} IEEE Xplore]](https://doi.org/10.1109/ICASSP.2010.5495764)
[[{{ rg_icon }} ResearchGate]](https://www.researchgate.net/publication/224150325_Melody_line_estimation_in_homophonic_music_audio_signals_based_on_temporal-variability_of_melodic_source)
[[{{ github_icon }} py2shpss]](https://github.com/tachi-hi/py2shpss "GitHub")
[[PyPI: py2shpss]](https://pypi.org/project/py2shpss/)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201002282496805257)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1360016867141557248)

1. Takuya Yoshioka, **Hideyuki Tachibana**, Tomohiro Nakatani, Masato Miyoshi,
**"Adaptive Dereverberation of Speech Signals with Speaker-Position Change Detection,"**
*Proceedings of 2009 IEEE International Conference of Acoustics, Speech, and Signal Processing (ICASSP2009),*
pp. 3733-3736, Apr. 2009, Taipei, Taiwan.
[[{{ ieee_icon }} IEEE Xplore]](https://doi.org/10.1109/ICASSP.2009.4960438)
[[{{ rg_icon }} ResearchGate]](https://www.researchgate.net/publication/220733452_Adaptive_dereverberation_of_speech_signals_with_speaker-position_change_detection)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=200902240345395035)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1360585448983847552)

## arXiv Preprints
1. LLM-jp (Chaoran Liu, Daisuke Kawahara, **Hideyuki Tachibana**, Hirokazu Kiyomaru, Jun Suzuki, Koshi Eguchi, Kouta Nakayama, Qianying Liu, Rio Yokota, Ryo Takahashi, Sadao Kurohashi, Sosuke Hosokawa, Taishi Nakamura, Takashi Kodama, Yun-Ang Wu, Yusuke Miyao, Yusuke Oda),
**"LLM-jp-4 Technical Report,"**
2026
[[{{ arxiv_icon }} arXiv:2610.19331]](https://arxiv.org/abs/2610.19331)
[[{{ hf_icon }} Hugging Face Papers]](https://huggingface.co/papers/2610.19331)
[[{{ hf_icon }} LLM-jp-4 Models]](https://huggingface.co/collections/llm-jp/llm-jp-4-models "Hugging Face Collection")
[[{{ hf_icon }} SFT data]](https://huggingface.co/datasets/llm-jp/llm-jp-4-thinking-sft-data "Hugging Face Dataset")
[[{{ hf_icon }} DPO data (8B)]](https://huggingface.co/datasets/llm-jp/llm-jp-4-8b-thinking-dpo-data "Hugging Face Dataset")
[[{{ hf_icon }} DPO data (32B-A3B)]](https://huggingface.co/datasets/llm-jp/llm-jp-4-32b-a3b-thinking-dpo-data "Hugging Face Dataset")
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202602200591414944)

1. Yuichiro Hoshino, **Hideyuki Tachibana**, Muneyoshi Inahara, Hiroto Takegawa,
**"RAD: Redundancy-Aware Distillation for Hybrid Models via Self-Speculative Decoding,"**
2025
[[{{ arxiv_icon }} arXiv:2505.22135]](https://arxiv.org/abs/2505.22135)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202502221280006834)

1. **Hideyuki Tachibana**, Mocho Go, Muneyoshi Inahara, Yotaro Katayama, Yotaro Watanabe,
**"Quasi-Taylor Samplers for Diffusion Generative Models based on Ideal Derivatives,"**
2021
[[{{ arxiv_icon }} arXiv:2112.13339]](https://arxiv.org/abs/2112.13339)
[[{{ audio_icon }} WaveGRIT audio]](https://tachi-hi.github.io/research/wavegrit/index.html)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202202203076707807)

## Non-refereed Articles/Presentations

1. 政野美和, 清丸寛一, 欅惇志, 堀尾海斗, 源怜維, 欅リベカ, 中山功太, **橘秀幸**, 河原大輔,
**"LLMの生成テキストの真偽検証のための日本語真偽判定データセットの構築"**,
*言語処理学会第32回年次大会 (NLP 2026)*, Q4-19, pp. 1969-1974, 2026年3月10日，宇都宮（ライトキューブ宇都宮）
[[{{ pdf_icon }} ANLP]](https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/Q4-19.pdf)
[[{{ program_icon }} Program]](https://anlp.jp/proceedings/annual_meeting/2026/index.html#Q4-19)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202602216552475286)

1. 政野美和, 欅リベカ, 欅惇志, 清丸寛一, 中山功太, 堀尾海斗, 源怜維, **橘秀幸**, 河原大輔,
**"LLMの生成テキストの真偽検証のための日本語言説分解データセットの構築と評価"**,
*言語処理学会第32回年次大会 (NLP 2026)*, Q3-7, pp. 1394-1399, 2026年3月10日，宇都宮（ライトキューブ宇都宮）
[[{{ pdf_icon }} ANLP]](https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/Q3-7.pdf)
[[{{ program_icon }} Program]](https://anlp.jp/proceedings/annual_meeting/2026/index.html#Q3-7)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202602226340894240)

1. 清丸寛一, 出口祥之, 政野美和, 源怜維, 堀尾海斗, 欅惇志, 中山功太, **橘秀幸**, 欅リベカ, 河原大輔,
**"LLM-jp FactCheck：学習コーパスに照らした真偽検証によるモデル応答の分析"**,
*言語処理学会第32回年次大会 (NLP 2026)*, P1-3, pp. 248-253, 2026年3月10日，宇都宮（ライトキューブ宇都宮）
[[{{ pdf_icon }} ANLP]](https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/P1-3.pdf)
[[{{ program_icon }} Program]](https://anlp.jp/proceedings/annual_meeting/2026/index.html#P1-3)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202602264269031749)

1. 星野悠一郎, **橘秀幸**, 稲原宗能, 竹川洋都, **"RAD: Redundancy-Aware Distillation for Hybrid Models via Self-Speculative Decoding,"**
*第28回情報論的学習理論ワークショップ (IBIS 2025)*, 1a-R-46, 2025年11月12日，那覇（那覇文化芸術劇場なはーと）
[[{{ arxiv_icon }} arXiv:2505.22135]](https://arxiv.org/abs/2505.22135)
[[{{ program_icon }} Program]](https://ibisml.org/ibis2025/posters/#1a-regular)

1. 政野美和, 欅リベカ, 欅惇志, 清丸寛一, 中山功太, 堀尾海斗, 源怜維, **橘秀幸**, 河原大輔, **"LLMの生成テキストの真偽検証のための日本語言説分解データセットの構築"**,
*情報処理学会 第265回自然言語処理研究発表会*, No. 1, pp. 1-12, 2025年9月21日，鹿児島（鹿児島大学）
[[{{ program_icon }} Program]](https://www.ipsj.or.jp/kenkyukai/event/nl265.html#hdg2)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202502244804283594)

1. 政野美和, 欅リベカ, 欅惇志, 清丸寛一, 中山功太, 堀尾海斗, 源怜維, **橘秀幸**, 河原大輔, **"LLMの生成テキストの真偽検証のための日本語言説分解データセットの構築"**,
*第20回YANSシンポジウム*, S5-P31, 2025年9月19日，浜松（アクトシティ浜松）
[[{{ program_icon }} Program]](https://yans.anlp.jp/entry/yans2025program#1400-1500-ポスターセッション-5)

1. 政野美和, 欅リベカ, 欅惇志, 清丸寛一, 中山功太, 堀尾海斗, 源怜維, **橘秀幸**, 河原大輔, **"LLMの生成テキストの真偽検証のための日本語言説分解データセットの構築"**,
*言語資源ワークショップ2025*, i1_2Cs, 2025年8月28日，オンライン開催
[[{{ pdf_icon }} NINJAL]](https://clrd.ninjal.ac.jp/lrw/lrw2025/i1-2Cs.pdf)
[[{{ program_icon }} Program]](https://clrd.ninjal.ac.jp/lrw2025-programme.html)
[[{{ program_icon }} 開催案内]](https://www.ninjal.ac.jp/events_jp/20250828/)

1. 矢野千紘, 呉孟超, **橘秀幸**, 竹川洋都, 渡邉陽太郎, **"大規模モデルの蒸留を用いた日本語文埋め込みモデル"**,
*第19回YANSシンポジウム*, S1-P35, 2024年9月5日，大阪（梅田スカイビル）
[[{{ program_icon }} Program]](https://yans.anlp.jp/entry/yans2024program#1140-1240-ポスターセッション-1)
[[{{ book_icon }} PKSHA 参加報告]](https://voice.pkshatech.com/n/n4330cd0d9305#efd81436-90fa-4554-a569-771abc3255a0)
[[{{ hf_icon }} GLuCoSE-base-ja-v2]](https://huggingface.co/pkshatech/GLuCoSE-base-ja-v2 "Hugging Face Model")
[[{{ hf_icon }} RoSEtta-base-ja]](https://huggingface.co/pkshatech/RoSEtta-base-ja "Hugging Face Model")

1. **橘秀幸**, **"AIはチャットAIの作り話を見破れるか？"**,
*武蔵野市寄付講座「現代教養特講」現代社会を支えるデータサイエンス・AI・Web3*, 第4回, 2024年5月17日，東京（亜細亜大学）
[[{{ pdf_icon }} Program]](https://www.musashino.or.jp/_res/projects/default_project/_page_/001/005/922/kihu20241.pdf#page=2)
[[researchmap]](https://researchmap.jp/tachi-hi/social_contribution/46464346)

1. 矢野千紘, 福地成彦, 深澤笙子, **橘秀幸**, 渡邉陽太郎,
**"LoRAを用いた大規模多言語文埋め込みモデルの構築"**,
*第18回YANSシンポジウム*, S5-P26, 2023年8月31日，東京（浅草橋ヒューリックホール）
[[{{ program_icon }} Program]](https://yans.anlp.jp/entry/yans2023program#1400-1500-ポスターセッション-5)
[[{{ book_icon }} PKSHA 参加報告]](https://voice.pkshatech.com/n/nf3b2cb0e9462#f2d0043d-c3b8-466e-922e-816dbbf116e2)
[[{{ hf_icon }} m-ST5]](https://huggingface.co/pkshatech/m-ST5 "Hugging Face Model")

1. 竹川佳成, 平田圭二, 糸山克寿, 大石康智, **橘秀幸**, 寺澤洋子, 土井啓成, 平野砂峰旅, 深山覚, 松原正樹, **“新博士によるパネルディスカッションIV「新博士さんいらっしゃい!」”**,
*情処研報*, MUS-104, No. 12, pp. 1-5, 2014年8月26日，京都（京都大学）
[[{{ pdf_icon }} IPSJ]](https://ipsj.ixsq.nii.ac.jp/records/102552)
[[{{ program_icon }} Program]](https://www.ipsj.or.jp/kenkyukai/event/mus104.html)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1572543027777522432)

1. **橘秀幸**, 亀岡弘和, 小野順貴, 嵯峨山茂樹, **“スペクトログラムの長距離滑らかさを考慮した調波打楽器音分離”**,
*情処研報*, MUS-99, No. 22, pp. 1-6, 2013年5月11日，東京（お茶の水女子大学）
[[{{ pdf_icon }} IPSJ]](https://ipsj.ixsq.nii.ac.jp/records/91817)
[[{{ program_icon }} Program]](https://www.ipsj.or.jp/kenkyukai/event/mus99.html)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201502228119914000)

1. **橘秀幸**, 水野優, 小野順貴, 嵯峨山茂樹, **“歌声抑圧手法とピッチ変換手法に基づくリアルタイム自動カラオケ生成システムEuterpe,”**
*日本音響学会講演論文集（秋）*, 2-10-11, 2012年9月20日，長野（信州大学）
[[{{ github_icon }} Euterpe]](https://github.com/tachi-hi/euterpe "GitHub")
[[{{ pdf_icon }} Program]](https://acoustics.jp/cms/wp_asj/wp-content/uploads/2019/02/2012autumn_program.pdf#page=18)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201202205583119017)

1. 齋藤大輔, 石原達馬, **橘秀幸**, 亀岡弘和, 嵯峨山茂樹, **“声質空間上での変換を用いた歌声らしさの転写,”**
*日本音響学会講演論文集（秋）*, 1-2-8, 2012年9月19日，長野（信州大学）
[[{{ pdf_icon }} Author's copy]](https://www.kecl.ntt.co.jp/people/kameoka.hirokazu/publications/Saito2012ASJ09published.pdf "Hirokazu Kameoka, NTT CS Labs")
[[{{ pdf_icon }} Program]](https://acoustics.jp/cms/wp_asj/wp-content/uploads/2019/02/2012autumn_program.pdf#page=3)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201202270703115173)

1. 安藤大地, 阿部ちひろ, 遠藤秀行, 伊藤仁, 伊東直哉, 三木翔太, 森勢将雅, 中村友彦, 岡田美咲, 佐々木将人, 澤田真吾, **橘秀幸**, 飛世速光, 宇野愛, 魚田知美, 山田祐雅, 山本龍一, **“デモンストレーション：音楽情報処理の研究紹介XI,”**
*情処研報*, MUS-96, No. 18, pp. 1-10, 2012年8月10日，金沢（近江町交流プラザ）
[[{{ pdf_icon }} IPSJ]](https://ipsj.ixsq.nii.ac.jp/records/83415)
[[{{ program_icon }} Program]](https://www.ipsj.or.jp/kenkyukai/event/mus96.html)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1571417127889402880)

	* **橘秀幸**, 水野優, 小野順貴, 嵯峨山茂樹, **“Euterpe1.1: 自動カラオケ（マイナスワン）生成システム”**

1. 齋藤大輔, 石原達馬, **橘秀幸**, 亀岡弘和, 嵯峨山茂樹, **“声質空間上での変換に基づく歌声らしさの転写に関する検討,”**
*情処研報*, MUS-96, No. 6, pp. 1-6, 2012年8月9日，金沢（近江町交流プラザ）
[[{{ pdf_icon }} IPSJ]](https://ipsj.ixsq.nii.ac.jp/records/83403)
[[{{ program_icon }} Program]](https://www.ipsj.or.jp/kenkyukai/event/mus96.html)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201202214565254429)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1574231877656504064)

1. **橘秀幸**, 亀岡弘和, 小野順貴, 嵯峨山茂樹, **“スペクトログラムの滑らかさの異方性に基づく調波音・打楽器音分離の各手法の性能比較,”**
*日本音響学会講演論文集（秋）*, 1-3-14, pp. 901-904, 2011年9月20日，松江（島根大学）
[[{{ pdf_icon }} Author's copy]](https://www.kecl.ntt.co.jp/people/kameoka.hirokazu/publications/Tachibana2011ASJ09published.pdf "Hirokazu Kameoka, NTT CS Labs")
[[{{ pdf_icon }} Program]](https://acoustics.jp/cms/wp_asj/wp-content/uploads/2019/02/2011autumn_program.pdf#page=4)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201102240380251508)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1010282257119815178 "CiNiiでは著者の一部のみ記載")

1. 水野優, **橘秀幸**, 嵯峨山茂樹, **“指揮／演奏追従再生システムのための音楽音響信号の位相再構成法に基づく実時間テンポ変換,”**
*日本音響学会講演論文集（秋）*, 1-3-12, pp. 897-898, 2011年9月20日，松江（島根大学）
[[{{ pdf_icon }} Program]](https://acoustics.jp/cms/wp_asj/wp-content/uploads/2019/02/2011autumn_program.pdf#page=4)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201102201758955139)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1010282257119815177 "CiNiiでは著者の一部のみ記載")

1. **橘秀幸**, 小野順貴, 嵯峨山茂樹, **“変動長スペクトル特徴量を用いた朗読音声と歌声の判別,”**
*日本音響学会講演論文集（春）*, 1-5-1, 2011年3月9日，東京（早稲田大学）
[[{{ pdf_icon }} Program]](https://acoustics.jp/cms/wp_asj/wp-content/uploads/2019/02/2011spring_program.pdf#page=2)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201102262731104250)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1573668924808468224)

1. **橘秀幸**, 小野順貴, 嵯峨山茂樹, **“周波数-変動長フィルタによる音声強調,”**
*電子情報通信学会技術研究報告*, Vol. 110, No. 452, SP2010-130, pp. 89–94, (日本音響学会聴覚研究会資料, Vol. 41, No. 2, H-2011-29, pp. 163–168), 2011年3月5日，東京（東京大学）
[[{{ pdf_icon }} IEICE]](https://ken.ieice.org/ken/paper/20110305x0FS/)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201102254164129634)
[[{{ index_icon }} CiNii Research (IEICE)]](https://cir.nii.ac.jp/crid/1520572357757614720)
[[{{ index_icon }} CiNii Research (ASJ)]](https://cir.nii.ac.jp/crid/1520290883975909376)

1. **橘秀幸**, 小野順貴, 嵯峨山茂樹, **“複数スペクトログラムに基づく信号の変動スペクトル表現とそれに基づく信号の新しい分析・分離手法の検討,”**
*第25回信号処理シンポジウム*, B1-1, pp. 171-176, 2010年11月24日，奈良（奈良女子大学）
[[{{ program_icon }} Program]](https://www.ieice.org/~sip/symp/2010/?cmd=program)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1573105974855051392)

1. **橘秀幸**, 小野順貴, 嵯峨山茂樹, **“HPSS に基づく音響信号の多重解像度時間周波数解析,”**
*日本音響学会講演論文集（秋）*, 3-10-5, pp. 607-608, 2010年9月16日，吹田（関西大学）
[[{{ pdf_icon }} Program]](https://acoustics.jp/cms/wp_asj/wp-content/uploads/2019/02/2010autumn_program.pdf#page=27)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201002216351126049)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1572261549924915584)

1. **橘秀幸**, 水野優, 小野順貴, 嵯峨山茂樹, **“カラオケ(マイナスワン) 演奏生成システム「Euterpe(エウテルペ)」,”**
*CrestMuse Symposium 2010*, 2010年9月13日，西宮（関西学院大学）
[[{{ pdf_icon }} 開催報告]](https://www.jst.go.jp/kisoken/crest/report/sh_heisei17/media/02katayori.pdf#page=84)

1. 鈴木隆文, **橘秀幸**, 戸高貴文, 古川浩太郎, 満渕邦彦, **“針筋電信号による指の動作推定（末梢神経信号による義手制御を目指して）,”**
*日本機械学会第22回バイオエンジニアリング講演会*, 1018, p. 182, 2010年1月9–10日，岡山（岡山理科大学）
[[{{ pdf_icon }} J-STAGE]](https://doi.org/10.1299/jsmebio.2009.22.182)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201002275654300480)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1390282680851568768)

1. **Hideyuki Tachibana**, Takuma Ono, Nobutaka Ono, Shigeki Sagayama,
**"Melody Extraction in Music Audio Signals by Melodic Component Enhancement and Pitch Tracking,"**
*MIREX 2009*, Audio Melody Extraction (extended abstract), Oct. 2009, Kobe, Japan.
[[{{ rg_icon }} ResearchGate]](https://www.researchgate.net/publication/228408717_MELODY_EXTRACTION_IN_MUSIC_AUDIO_SIGNALS_BY_MELODIC_COMPONENT_ENHANCEMENT_AND_PITCH_TRACKING)
[[{{ program_icon }} Program]](https://ismir2009.ismir.net/program.html)

1. **橘秀幸**, 小野拓磨, 小野順貴, 嵯峨山茂樹, **“歌声のゆらぎに着目した歌声強調に基づく音楽音響信号のメロディライン推定,”**
*日本音響学会講演論文集（秋）*, 2-5-7, pp. 843-844, 2009年9月16日，郡山（日本大学）
[[{{ pdf_icon }} Program]](https://acoustics.jp/cms/wp_asj/wp-content/uploads/2019/02/H21_autumn_meeting_program.pdf#page=15)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=200902240392694997)

1. **橘秀幸**, 小野順貴, 嵯峨山茂樹, **“スペクトルの時間変化に基づく音楽音響信号からの歌声成分の強調と抑圧,”**
*情処研報*, MUS-81, No. 12, pp. 1-6, 2009年7月30日，福島（ホテル聚楽）
[[{{ program_icon }} Program]](https://www.ipsj.or.jp/09sig/kaikoku/2009/MUS81.html)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=200902252638928540)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1520853834463358464)

1. **橘秀幸**, 小野順貴, 嵯峨山茂樹, **“多重HPSS 法による混合音中の音声強調,”**
*日本音響学会講演論文集（春）*, 3-9-7, pp. 721-722, 2009年3月19日，東京（東京工業大学）
[[{{ pdf_icon }} Program]](https://acoustics.jp/cms/wp_asj/wp-content/uploads/2019/02/H21_spring_meeting_program.pdf#page=29)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=200902280391083899)

1. **橘秀幸**, 小野順貴, 嵯峨山茂樹, **“多重HPSS 法によるモノラル音楽音響信号に対するボーカル抑圧,”**
*日本音響学会講演論文集（春）*, 2-8-8, pp. 853-854, 2009年3月18日，東京（東京工業大学）
[[{{ rg_icon }} ResearchGate]](https://www.researchgate.net/publication/362231470_Vocal_Sound_Suppression_in_Monaural_Audio_Signals_by_Multi-stage_Harmonic-Percussive_Sound_Separation_HPSS)
[[{{ pdf_icon }} Program]](https://acoustics.jp/cms/wp_asj/wp-content/uploads/2019/02/H21_spring_meeting_program.pdf#page=19)
[[{{ index_icon }} J-GLOBAL]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=200902251847550451)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1572543025856736640 "CiNiiでは852–853頁と記載")

1. **橘秀幸**, 鈴木隆文, 満渕邦彦, **“義手制御に向けた針筋電信号による手指状態推定‐単収縮モデルを用いた推定手法の提案‐”**,
*電子情報通信学会技術研究報告*, NC2008-56, pp. 107-110, (電気学会研究会資料Vol. MBE-08, pp. 53-56), 2008年10月24日，仙台（東北大学）
[[{{ pdf_icon }} Abstract (IEICE)]](https://ken.ieice.org/ken/paper/20081024NagM/eng/)
[[{{ index_icon }} J-GLOBAL (電気学会)]](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=200902284901485038)
[[{{ index_icon }} CiNii Research]](https://cir.nii.ac.jp/crid/1520853834319567744)
