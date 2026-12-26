import { useMemo, useState } from 'react';
import { Play, Heart, FileText, ExternalLink } from 'lucide-react';

import coverAonL1Uj5E5 from '@/assets/video-covers/AonL1Uj5E5.jpg';
import coverAHiBGahViW from '@/assets/video-covers/AHiBGahViW.jpg';
import coverAJnsxkANQN from '@/assets/video-covers/AJnsxkANQN.jpg';
import coverA5Xpf3NzJu from '@/assets/video-covers/A5Xpf3NzJu.jpg';
import coverAgOCYOgGVT from '@/assets/video-covers/AgOCYOgGVT.jpg';
import coverAvJY0QPKrt from '@/assets/video-covers/AvJY0QPKrt.jpg';
import coverAzDephh2E from '@/assets/video-covers/AzDephh2E.jpg';
import coverAgu3LLcyH from '@/assets/video-covers/Agu3LLcyH.jpg';
import coverAcWmljZEz from '@/assets/video-covers/AcWmljZEz.jpg';
import coverAcMvxot9b from '@/assets/video-covers/AcMvxot9b.jpg';
import coverAA63XWfca from '@/assets/video-covers/AA63XWfca.jpg';
import coverAAhNzwFl2 from '@/assets/video-covers/AAhNzwFl2.jpg';
import coverAIFDJGaMP from '@/assets/video-covers/AIFDJGaMP.jpg';
import coverAks9ABERq from '@/assets/video-covers/Aks9ABERq.jpg';
import coverAaxSPADLU from '@/assets/video-covers/AaxSPADLU.jpg';
import coverAIrCLrSW1 from '@/assets/video-covers/AIrCLrSW1.jpg';
import coverAZjSpUkAb from '@/assets/video-covers/AZjSpUkAb.jpg';
import coverAlY7CsBKx from '@/assets/video-covers/AlY7CsBKx.jpg';
import coverAyjXYh6B9 from '@/assets/video-covers/AyjXYh6B9.jpg';
import coverA929PEINk from '@/assets/video-covers/A929PEINk.jpg';
import coverAAEvipNvO from '@/assets/video-covers/AAEvipNvO.jpg';
import coverAfdxNVypY from '@/assets/video-covers/AfdxNVypY.jpg';
import coverAefAG8Bio from '@/assets/video-covers/AefAG8Bio.jpg';
import coverAJF5jtYf6 from '@/assets/video-covers/AJF5jtYf6.jpg';
import coverAvESjqJFH from '@/assets/video-covers/AvESjqJFH.jpg';
import coverAL2hfwGd2 from '@/assets/video-covers/AL2hfwGd2.jpg';
import coverA5qOGGI6H from '@/assets/video-covers/A5qOGGI6H.jpg';
import coverAFikZTmfQ from '@/assets/video-covers/AFikZTmfQ.jpg';
import coverA8IDHfYI4 from '@/assets/video-covers/A8IDHfYI4.jpg';
import coverAggwhRr7C from '@/assets/video-covers/AggwhRr7C.jpg';
import coverAzUWG9sTo from '@/assets/video-covers/AzUWG9sTo.jpg';
import coverA6QgVoCGN from '@/assets/video-covers/A6QgVoCGN.jpg';
import coverAMF1FhYJQ from '@/assets/video-covers/AMF1FhYJQ.jpg';
import coverAwztPqcW7 from '@/assets/video-covers/AwztPqcW7.jpg';
import coverAgxVuIm07 from '@/assets/video-covers/AgxVuIm07.jpg';
import coverKXF9W7ZpKG from '@/assets/article-covers/KXF9W7ZpKG7gKQ_D7NelKg.jpg';
import coverSalesTips from '@/assets/article-covers/sales-tips.jpg';
import coverTongrentang from '@/assets/article-covers/tongrentang.jpg';
import coverLivestreamProductMarketing from '@/assets/article-covers/livestream-product-marketing.jpg';
import coverPcOpsUpgrade from '@/assets/article-covers/pc-ops-upgrade.jpg';
import coverThirdPartyModel from '@/assets/article-covers/third-party-model.jpg';
import coverBabycare from '@/assets/article-covers/babycare.jpg';
import coverCheckinFree from '@/assets/article-covers/checkin-free.jpg';
import coverKaidishi from '@/assets/article-covers/kaidishi.jpg';
import coverFreeQa from '@/assets/article-covers/free-qa.jpg';
import coverTsinghuaHighSchool from '@/assets/article-covers/tsinghua-high-school.jpg';
import coverEcommerceLivestream from '@/assets/article-covers/ecommerce-livestream.jpg';
import coverOfflineEvent from '@/assets/article-covers/offline-event.jpg';
import coverThreePlugins from '@/assets/article-covers/three-plugins.jpg';
import coverMarketing5Scenes from '@/assets/article-covers/marketing-5-scenes.jpg';
import coverHarmonyosPc from '@/assets/article-covers/harmonyos-pc.jpg';
import coverJackjones from '@/assets/article-covers/jackjones.jpg';
import coverHoursLimitRemoved from '@/assets/article-covers/hours-limit-removed.jpg';
import coverSeedream55 from '@/assets/article-covers/seedream-5.5.jpg';
import coverNutrend from '@/assets/article-covers/nutrend.jpg';
import coverDouble11Livestream from '@/assets/article-covers/double11-livestream.jpg';
import coverFinanceResearchLive from '@/assets/article-covers/finance-research-live.jpg';
import coverMoreModelsDeal from '@/assets/article-covers/more-models-deal.jpg';
import coverMorganSmart from '@/assets/article-covers/morgan-smart.jpg';
import coverDoudianPlugin from '@/assets/article-covers/doudian-plugin.jpg';
import coverZhishenTech from '@/assets/article-covers/zhishen-tech.jpg';
import coverMengshiAuto from '@/assets/article-covers/mengshi-auto.jpg';
import coverCrossBorderEcommerce from '@/assets/article-covers/cross-border-ecommerce.jpg';
import coverCdn1 from '@/assets/article-covers/kegUvHaA0d4V1aObPnu75Pcqjnyy4Abc6mibQv8Sk2ylM57a68YicRJibINmESFl3JzML7t7Ra8h9BgIY2tXdPT3WxHOGLkImcqKkWUgSZ0528.jpg';
import coverCdn2 from '@/assets/article-covers/kegUvHaA0d73DnoEPwr2kJTCscXqMLrTjB4m4zetOdxos0vxfoLAw1ibaU0sP6ibhVmXicHdzK0QicAd0OCDG2AQ2HWsmCz2Kr3P6xmicg4dRicaA.jpg';
import coverCdn3 from '@/assets/article-covers/kegUvHaA0d7wFPmtJgW425KUhpwrmViaF7dLbgSictHr9KPz7Yd3gcyrsGj5hhApGNqqTqGTtNcOD2fUbPohxG4fb9TCMopY0MOwNeN70zn3o.jpg';
import coverCdn4 from '@/assets/article-covers/kegUvHaA0d4FgMCYDnJ0ZqIwqE0YbBNUvxBcm06AMQRIGvw6fF5uDO3Ro2u64tCYjKicyLicvBB7GiaanmWBaWIzvy7lPhEyBjpwsFqrCrqpOc.jpg';
import coverCdn5 from '@/assets/article-covers/kegUvHaA0d7bD9Q55vRYNCAVibskujcW8x20jBj91hUqXr9tn1ftgTiap5stOW0veyicmEUjXSibdI6D7XvPubzVJsVtrV6MaNqrAYiaE5I0blPo.jpg';
import coverCdn6 from '@/assets/article-covers/kegUvHaA0d50ic83Olehkvc3TibkVE7YrMFMuPFhdbYuWlsDbXlzpGIxicdSiba7P47JWtaLWubdUq1HJuqRPgJsz0Nu4RicU5icS29Ro81THHQ0k.jpg';
import coverCdn7 from '@/assets/article-covers/kegUvHaA0d4dGghqLhuqxk7FkViaWbYAz74hahbSrwHCxkC07u4GdnNSyW1J2gaZDvv2RaguBzcFv8ia3O9p1enELgVOxHplyGuTvzMQUzFlM.jpg';
import coverCdn8 from '@/assets/article-covers/kegUvHaA0d6szuib9kiblSEToibXBcvCbOJiceHweAqmB4iaq77HFppV6r9icia0ic9xcueaetugwZe3F0mAZbqs7h2SOfXibta2sicOnWyEy31yB2ars.jpg';
import coverCdn9 from '@/assets/article-covers/kegUvHaA0d7vLJHX10iaU0fHZI1efKyEBzWO2KZx8VmIrddMlLRRdQ2hvctjHvjkhOYI5lV7kdfVy60wkV6lQ9e64icjyJRib55M7qGv6HVicOM.jpg';
import coverCdn10 from '@/assets/article-covers/kegUvHaA0d7gCNZgnl1VZzEUpjnKHcjREXkDlF9SzE2fC1ZPD6cBAly3I6HlntFuU1YibyG7hicz6Ko34tIZBEgnYLibjLMxeG4vxFplhWV9LY.jpg';
import coverCdn11 from '@/assets/article-covers/kegUvHaA0d7apqKumlWfspyoNs6SGHo9ey9wJuwWxc70Wh9Sjj6tcevOpkibrZsd4YwUA8DzJFsxNdS6ibK7Xq9UrHBfYKGhNtdkC0pO2Jp2Q.jpg';
import coverCdn12 from '@/assets/article-covers/kegUvHaA0d77zcm5tiaZRUzIbEex5OWCohHtCo2CvuNoaJ7cOB1O0kMQFnxys25I13pgCMmG4kaDTgNibjjfeTtNgqAmr6pUljf3WiaY6smP54.jpg';
import coverCdn13 from '@/assets/article-covers/kegUvHaA0d7JaXoUp5ODedn2AjfSfK7H5ic4A9wowkUm3prUiaZ4meSXc3bfWgwZU0LcpfibPNlLjV81VyM2OpohEDG7Ir7nm9b91woMDhhgFw.jpg';
import coverCdn14 from '@/assets/article-covers/kegUvHaA0d5h0mUsUb8jcd5h3RhpRch0SibZ7ADichrlBOibOfNsOAia0FY5rmoqSRkPCUhGXICH2A3nSEZWGlnmGMWWXXb9xOM07bxQoUjoPOs.jpg';
import coverCdn15 from '@/assets/article-covers/xuOicI3dWzXwVkGjnD3Df3WfODEorofbUxbtbo1eIFyXfk2fTiaakyAkGWdAd79YwwqXCgNRHYmXoHFgicugMtpx3ha3brKfptwYob6OLcCjPI.jpg';
import coverCdn16 from '@/assets/article-covers/kegUvHaA0d5bPvXOXyPhp9QXTm6ddX6VSW9E7cbRia4nq2S5X2OPbmWPkuFgB6kDw22ELDPgUJpCdluyCANSWCuUbONU9EAibWQA0Ln2xvtVU.jpg';
import coverCdn17 from '@/assets/article-covers/kegUvHaA0d6lReC10F0XIyvAEkhBt7iapSS1uxmibegWx4GHHibCk2XlFjWY5GEAUmaYDzuvcO4WK3cK6dLjdcxaDUZh5kUS6Uv4XozbaPNoDA.jpg';
import coverCdn18 from '@/assets/article-covers/kegUvHaA0d4YXd2V2Ukh9klXmEB6KlsbmPicvL05malq5BnXTOFSnOXicPlbmDial5dzicgrpdPONEichFGG7kW5OQ5TvDte8LX8Qm3QYt96QGibc.jpg';
import coverCdn19 from '@/assets/article-covers/kegUvHaA0d6mkdLlJjR29iaqngZIw794icWt3pSKsLxiapjodaaIthfLo0uAxshRn8tt8gkTfb9uIyvcojyucbVXGp8vtlH5Pf07WaL1MMKUv8.jpg';
import coverCdn20 from '@/assets/article-covers/kegUvHaA0d7tGrxveJ8YEYe8bH4hH51RDEAIwuTU7nVIYOLrXwYicX6ESqKNc3UsYl0pC6aDDb3dWIzGP9y4fvkPnHqHnMcpvic0FgicJnXC8I.jpg';
import coverCdn21 from '@/assets/article-covers/kegUvHaA0d4OC04YhZh8dKPfrun6kibEYpgb8aHhy6R2le954h5zpV40ubHCN5fTEVX0vnHraliaT0jJTfKqAmfqicGercXdpA9h8nfrjCFMqM.jpg';
import coverCdn22 from '@/assets/article-covers/kegUvHaA0d48IfLh3ROd6YCjkMpzEeHiarlmjIRlpswO4f8hapiaYCzy5Gbeof3IJ2EsibyU2py44ibP01WHgplTZmZKFBvZzq8MFicjUib4NfibiaM.jpg';
import coverCdn23 from '@/assets/article-covers/kegUvHaA0d4yaSStCwFULhBX5Dor7Xgh1D2wEzMoNfWtt3ochGbkaej5kSpkVjB2V0oX6ibswHOicmH7ZxvWwOhmtPfPjQDOM31icecbkZDYco.jpg';
import coverCdn24 from '@/assets/article-covers/kegUvHaA0d74FBqhulic12kCkyzCwebWiauWx8TJHzicXHoOH10U6IbIQZoU3HOiaT3LWB91ppuU7dy5YHzr3Rx1bM3RG3AFKcHSg2OupDlrmmw.jpg';
import coverCdn25 from '@/assets/article-covers/kegUvHaA0d5WGrFA32pSqS6k5HLoq5zuic4JlhrAJhU6LM3icZiabzT2TkLsnO5iafIn3wicjoXfR27qT5PSqd8RR0zaSS03xshWBF6micVTrkqns.jpg';
import coverCdn26 from '@/assets/article-covers/kegUvHaA0d7nyAkWTtaQXlZtMFH4d37k8kEMkgWibGjLAfG2ITFWJmtKZIpOMNdMlFNqsrKnwu3ItjkR81r0BTEOkbNfiax81f3H6kCwFhwSo.jpg';
import coverCdn27 from '@/assets/article-covers/kegUvHaA0d48AV7hwpWoyaNtx1e4TmK4q1KQT9PIPibncWicSibhca9wqJic5UCzmicxAfPYrWUsTEPbyVDzVH1iaBdKV3NIkWIiassC61hzJgseKQ.jpg';
import coverCdn28 from '@/assets/article-covers/kegUvHaA0d4Bkk96IQnKHJakc17at4GvGY4X7fjYpD2UOay2icLUm5jgkLC4ic2viba9K3Sp32Sh0ib8ubyUr97B7Jc5HQx0cOXuwFIL79RbzR0.jpg';
import coverCdn29 from '@/assets/article-covers/kegUvHaA0d6g2XAQUK93P4f1Qn6icWibIFZGZYTiaALD3QFT24tib9I9od6yia67bPfOyibmTDia1wcEbeGLwic07ib14wK5OarhfIiciaGvoaXtFfhxlw.jpg';
import coverCdn30 from '@/assets/article-covers/kegUvHaA0d59rmTpjxZXT1FBep0TtvHlc8hAUR8dHsRNMbzoz2SibrYEBp0qGIZvDIBiaw1dJfCKL4Sqa8TE5h3tzEkFSDWgvZJHE36ccoj3c.jpg';
import coverCdn31 from '@/assets/article-covers/kegUvHaA0d5oCUBibRKHUgludLZiaEiadEkPJZv3XSVaWiaUs5iayTVPWz3sbRu1tOTR0ma8M8tViauULtbURpLbCJzfcl0R8JGhpwQMMoPmyTWfQ.jpg';
import coverCdn32 from '@/assets/article-covers/kegUvHaA0d47YGp6pgW3hYZMMpxlyYImJDLuId77vLjf9m4SXJffzuYl8bhTHjvzCRRTNWnkeNXLkeCKxMV8w2VJt0YbxZMq08Pxpap99Z8.jpg';
import coverCdn33 from '@/assets/article-covers/kegUvHaA0d4X35REVBXUc6eeANXO5iakwibTzGsao3bLJ7ic51r8VL2SbD4NHBUHpyibqXMyOkFIWeALLn2DNTsRYDprWrPSOEf9ITqibX8Fj2KY.jpg';
import coverCdn34 from '@/assets/article-covers/kegUvHaA0d47ejFk5g9iaAdhAM1Ektko0Pevsib99xxwlnibfxcNceudFXX7nNdhsUQ5dVPz4B6wHnhZv09rC1V8Uws5NaBdccCic1uhOCOa4KQ.jpg';
import cover21GZC from '@/assets/article-covers/_gZZJUU60ZVlN-cM2Ide3g.jpg';
import cover3M8B from '@/assets/article-covers/x1Ec7R9b4O2Eg096TRvtdQ.jpg';
import coverProWork from '@/assets/article-covers/Ak8kwATr9p09uWe3zKoDPQ.jpg';
import coverKSFMianbing from '@/assets/article-covers/j_a92LpIPLc9MirOkPrxZg.jpg';
import coverHonghuang from '@/assets/article-covers/zA-r7wZ_cKtYxjB86CclYw.jpg';
import coverBosch from '@/assets/article-covers/ITl65m1-_K2u0ql7yEyLBw.jpg';
import coverGLM54 from '@/assets/article-covers/H-3foXaK4lcSAX1hlMF87Q.jpg';
import coverFinanceTutorial from '@/assets/article-covers/xX7eC4sbN5D25zUqrDlCIA.jpg';
import coverForceDadaohui from '@/assets/article-covers/force-dadaohui.jpg';
import coverDouYouJuehuo from '@/assets/article-covers/LNu132_Tj-fD1i5_LhUwBQ.jpg';
import coverAIXianfeng from '@/assets/article-covers/f1MLnutf1LcCUznifganlA.jpg';
import coverEduGaoshou from '@/assets/article-covers/jTu027muQRohZi6K-0Nh5A.jpg';
import coverSAP from '@/assets/article-covers/ZsAPoJkDUrgwM7txcTKsig.jpg';
import coverMoka from '@/assets/article-covers/7eNKyuBG_pAusGvwPeYN4w.jpg';
import coverJianYingPlugin from '@/assets/article-covers/gwpuHRMWvJyYcYf_EfBqzQ.jpg';
import coverLuckinPromo from '@/assets/article-covers/UdNmYVN8vT6vwCsT1an4fg.jpg';
import coverXingtuPlugin from '@/assets/article-covers/DBdciFZDLvWJPaOyrM7e-Q.jpg';
import coverJimengPlugin from '@/assets/article-covers/-Cmu4g55Xs2dm2AITOeeJw.jpg';
import coverMedicalMember from '@/assets/article-covers/cgx3JSGfSIy_H4oj9FajxA.jpg';
import coverHonghuangRecap from '@/assets/article-covers/xVLZQKir71_HRRQ19_2BwA.jpg';
import coverAIXianfengContest from '@/assets/article-covers/8rRnNPXqBzBBIfeumkVPQQ.jpg';
import coverTravelAgency from '@/assets/article-covers/emCmwI1Yge8l5rtvcosogA.jpg';
import coverYuntuPlugin from '@/assets/article-covers/rjCQjvHheiKdiP73vxgG0g.jpg';
import coverAIColleagueLaunch from '@/assets/article-covers/y9A6x2d5jpQwMxlGwup3FA.jpg';
import cover160Badges from '@/assets/article-covers/rXxJp3oDY_BsYnNOpomZ_w.jpg';
import coverMiniMaxM4 from '@/assets/article-covers/RHBdlMiGjH6hVxrsMxckZQ.jpg';
import coverZhongjianInstall from '@/assets/video-covers/AUGSbyUMb.jpg';
import coverEmptyBox from '@/assets/video-covers/AVqhHdNVC.jpg';
import coverAllSet from '@/assets/video-covers/AGJWwq778.jpg';
import coverAIInGroup from '@/assets/video-covers/AApsMiLlN.jpg';
import coverAIColleagueVideo from '@/assets/video-covers/ArQxFfuZHd.jpg';
import coverCreativeIdea from '@/assets/video-covers/AqyLtTy2NM.jpg';
import coverOneManEditorial from '@/assets/video-covers/AkKhj82H0J.jpg';
import coverProcrastination from '@/assets/video-covers/AwPkpfcSyB.jpg';

import cover6wGdFiYjLnYmGoejpaHyA from '@/assets/article-covers/6wGdFiYjL_nYmGoejpaHyA.jpg';
import covereHLGhVRue4da7ktNdrY2xA from '@/assets/article-covers/eHLGhVRue4da7ktNdrY2xA.jpg';
import coverbxWyo7fuEY9oULxKgfTPiQ from '@/assets/article-covers/bxWyo7fuEY9oULxKgfTPiQ.jpg';
import coveril3loo23kvUxm3KeEBgA from '@/assets/article-covers/il3loo23k_vUxm3KeEBg_A.jpg';
import cover0qVnwklBedPOea5NM1HA from '@/assets/article-covers/0qVnwklBe-dP-Oea5NM1HA.jpg';
import coverWDZjvIbvfNnwH0Ykf5A from '@/assets/article-covers/WDZjvIbv-_fNnwH0_Ykf5A.jpg';
import coverUCaSCyT0dzTdPUqiXIKr7A from '@/assets/article-covers/UCaSCyT0dzTdPUqiXIKr7A.jpg';
import coverrzmirK6aa4wu4ElxXDtg from '@/assets/article-covers/-rzmirK6aa4wu4ElxX-Dtg.jpg';
import coversRXsTJ3rKIaQ1vgbaadhZg from '@/assets/article-covers/sRXsTJ3rKIaQ1vgbaadhZg.jpg';
import coverJaNBfIhl2TA5i2jGM36g from '@/assets/article-covers/JaNBf_Ihl2T_A5i2jGM36g.jpg';
import cover51E9KcfeFqbAnuivlNL7IQ from '@/assets/article-covers/51E9KcfeFqbAnuivlNL7IQ.jpg';
import coverVSmeOulpkXWZLBcnQBa8A from '@/assets/article-covers/VSmeOulpkX_WZLBcnQBa8A.jpg';
import coverVVzr3Q68WKBDjmfq6WUKPw from '@/assets/article-covers/VVzr3Q68WKBDjmfq6WUKPw.jpg';
import coverv6QeUdXBvuJnxAoJSmOBKw from '@/assets/article-covers/v6QeUdXBvuJnxAoJSmOBKw.jpg';
import coveruqOEv7vO6gnhNPn4AglOvQ from '@/assets/article-covers/uqOEv7vO6gnhNPn4AglOvQ.jpg';
import coverAM1Ls10xO from '@/assets/video-covers/AM1Ls10xO.jpg';
import coverAEErtdh3o from '@/assets/video-covers/AEErtdh3o.jpg';
import coverA6PPj0Rn39 from '@/assets/video-covers/A6PPj0Rn39.jpg';
import coverAqXeq6ZrG from '@/assets/video-covers/AqXeq6ZrG.jpg';
import coverAPEMyIw90 from '@/assets/video-covers/APEMyIw90.jpg';
import coverAXDp8RggJ from '@/assets/video-covers/AXDp8RggJ.jpg';
import coverAovfaGaxb from '@/assets/video-covers/AovfaGaxb.jpg';
import coverASeAXbSlu from '@/assets/video-covers/ASeAXbSlu.jpg';
import coverA9JZlsUTz from '@/assets/video-covers/A9JZlsUTz.jpg';
import coverAPGDvzdVq from '@/assets/video-covers/APGDvzdVq.jpg';
import coverAERN4oU35 from '@/assets/video-covers/AERN4oU35.jpg';
import coverAEOFEkKa9 from '@/assets/video-covers/AEOFEkKa9.jpg';
import coverAxzzjSQQe from '@/assets/video-covers/AxzzjSQQe.jpg';
import coverAyjoWEKm6 from '@/assets/video-covers/AyjoWEKm6.jpg';
import coverAJ40SrJPO from '@/assets/video-covers/AJ40SrJPO.jpg';
import coverAO3dfHG8t from '@/assets/video-covers/AO3dfHG8t.jpg';
import coverAL0vmNCIU from '@/assets/video-covers/AL0vmNCIU.jpg';
import coverAq7mOPKpa from '@/assets/video-covers/Aq7mOPKpa.jpg';
import coverAepOO8Oc1 from '@/assets/video-covers/AepOO8Oc1.jpg';
import coverALIX5okZl from '@/assets/video-covers/ALIX5okZl.jpg';
import coverAHYDpB2Q4 from '@/assets/video-covers/AHYDpB2Q4.jpg';

const videoCoverMap: Record<string, string> = {
  AonL1Uj5E5: coverAonL1Uj5E5,
  AHiBGahViW: coverAHiBGahViW,
  AJnsxkANQN: coverAJnsxkANQN,
  A5Xpf3NzJu: coverA5Xpf3NzJu,
  AgOCYOgGVT: coverAgOCYOgGVT,
  AvJY0QPKrt: coverAvJY0QPKrt,
  AzDephh2E: coverAzDephh2E,
  Agu3LLcyH: coverAgu3LLcyH,
  AcWmljZEz: coverAcWmljZEz,
  AcMvxot9b: coverAcMvxot9b,
  AA63XWfca: coverAA63XWfca,
  AAhNzwFl2: coverAAhNzwFl2,
  AIFDJGaMP: coverAIFDJGaMP,
  Aks9ABERq: coverAks9ABERq,
  AaxSPADLU: coverAaxSPADLU,
  AIrCLrSW1: coverAIrCLrSW1,
  AZjSpUkAb: coverAZjSpUkAb,
  AlY7CsBKx: coverAlY7CsBKx,
  AyjXYh6B9: coverAyjXYh6B9,
  A929PEINk: coverA929PEINk,
  AAEvipNvO: coverAAEvipNvO,
  AfdxNVypY: coverAfdxNVypY,
  AefAG8Bio: coverAefAG8Bio,
  AJF5jtYf6: coverAJF5jtYf6,
  AvESjqJFH: coverAvESjqJFH,
  AL2hfwGd2: coverAL2hfwGd2,
  A5qOGGI6H: coverA5qOGGI6H,
  AFikZTmfQ: coverAFikZTmfQ,
  A8IDHfYI4: coverA8IDHfYI4,
  AggwhRr7C: coverAggwhRr7C,
  AzUWG9sTo: coverAzUWG9sTo,
  A6QgVoCGN: coverA6QgVoCGN,
  AMF1FhYJQ: coverAMF1FhYJQ,
  AwztPqcW7: coverAwztPqcW7,
  AgxVuIm07: coverAgxVuIm07,
  AUGSbyUMb: coverZhongjianInstall,
  AVqhHdNVC: coverEmptyBox,
  AGJWwq778: coverAllSet,
  AApsMiLlN: coverAIInGroup,
  ArQxFfuZHd: coverAIColleagueVideo,
  AqyLtTy2NM: coverCreativeIdea,
  AkKhj82H0J: coverOneManEditorial,
  AwPkpfcSyB: coverProcrastination,
  AM1Ls10xO: coverAM1Ls10xO,
  AEErtdh3o: coverAEErtdh3o,
  A6PPj0Rn39: coverA6PPj0Rn39,
  AqXeq6ZrG: coverAqXeq6ZrG,
  APEMyIw90: coverAPEMyIw90,
  AXDp8RggJ: coverAXDp8RggJ,
  AovfaGaxb: coverAovfaGaxb,
  ASeAXbSlu: coverASeAXbSlu,
  A9JZlsUTz: coverA9JZlsUTz,
  APGDvzdVq: coverAPGDvzdVq,
  AERN4oU35: coverAERN4oU35,
  AEOFEkKa9: coverAEOFEkKa9,
  AxzzjSQQe: coverAxzzjSQQe,
  AyjoWEKm6: coverAyjoWEKm6,
  AJ40SrJPO: coverAJ40SrJPO,
  AO3dfHG8t: coverAO3dfHG8t,
  AL0vmNCIU: coverAL0vmNCIU,
  Aq7mOPKpa: coverAq7mOPKpa,
  AepOO8Oc1: coverAepOO8Oc1,
  ALIX5okZl: coverALIX5okZl,
  AHYDpB2Q4: coverAHYDpB2Q4,
};

const articleCoverMap: Record<string, string> = {
  'KXF9W7ZpKG7gKQ_D7NelKg': coverKXF9W7ZpKG,
  'sales-tips': coverSalesTips,
  tongrentang: coverTongrentang,
  'livestream-product-marketing': coverLivestreamProductMarketing,
  'pc-ops-upgrade': coverPcOpsUpgrade,
  'third-party-model': coverThirdPartyModel,
  babycare: coverBabycare,
  'checkin-free': coverCheckinFree,
  kaidishi: coverKaidishi,
  'free-qa': coverFreeQa,
  'tsinghua-high-school': coverTsinghuaHighSchool,
  'ecommerce-livestream': coverEcommerceLivestream,
  'offline-event': coverOfflineEvent,
  'three-plugins': coverThreePlugins,
  'marketing-5-scenes': coverMarketing5Scenes,
  'harmonyos-pc': coverHarmonyosPc,
  jackjones: coverJackjones,
  'hours-limit-removed': coverHoursLimitRemoved,
  'seedream-5.5': coverSeedream55,
  nutrend: coverNutrend,
  'double11-livestream': coverDouble11Livestream,
  'finance-research-live': coverFinanceResearchLive,
  'more-models-deal': coverMoreModelsDeal,
  'morgan-smart': coverMorganSmart,
  'doudian-plugin': coverDoudianPlugin,
  'zhishen-tech': coverZhishenTech,
  'mengshi-auto': coverMengshiAuto,
  'cross-border-ecommerce': coverCrossBorderEcommerce,
  'kegUvHaA0d4V1aObPnu75Pcqjnyy4Abc6mibQv8Sk2ylM57a68YicRJibINmESFl3JzML7t7Ra8h9BgIY2tXdPT3WxHOGLkImcqKkWUgSZ0528': coverCdn1,
  'kegUvHaA0d73DnoEPwr2kJTCscXqMLrTjB4m4zetOdxos0vxfoLAw1ibaU0sP6ibhVmXicHdzK0QicAd0OCDG2AQ2HWsmCz2Kr3P6xmicg4dRicaA': coverCdn2,
  'kegUvHaA0d7wFPmtJgW425KUhpwrmViaF7dLbgSictHr9KPz7Yd3gcyrsGj5hhApGNqqTqGTtNcOD2fUbPohxG4fb9TCMopY0MOwNeN70zn3o': coverCdn3,
  'kegUvHaA0d4FgMCYDnJ0ZqIwqE0YbBNUvxBcm06AMQRIGvw6fF5uDO3Ro2u64tCYjKicyLicvBB7GiaanmWBaWIzvy7lPhEyBjpwsFqrCrqpOc': coverCdn4,
  'kegUvHaA0d7bD9Q55vRYNCAVibskujcW8x20jBj91hUqXr9tn1ftgTiap5stOW0veyicmEUjXSibdI6D7XvPubzVJsVtrV6MaNqrAYiaE5I0blPo': coverCdn5,
  'kegUvHaA0d50ic83Olehkvc3TibkVE7YrMFMuPFhdbYuWlsDbXlzpGIxicdSiba7P47JWtaLWubdUq1HJuqRPgJsz0Nu4RicU5icS29Ro81THHQ0k': coverCdn6,
  'kegUvHaA0d4dGghqLhuqxk7FkViaWbYAz74hahbSrwHCxkC07u4GdnNSyW1J2gaZDvv2RaguBzcFv8ia3O9p1enELgVOxHplyGuTvzMQUzFlM': coverCdn7,
  'kegUvHaA0d6szuib9kiblSEToibXBcvCbOJiceHweAqmB4iaq77HFppV6r9icia0ic9xcueaetugwZe3F0mAZbqs7h2SOfXibta2sicOnWyEy31yB2ars': coverCdn8,
  'kegUvHaA0d7vLJHX10iaU0fHZI1efKyEBzWO2KZx8VmIrddMlLRRdQ2hvctjHvjkhOYI5lV7kdfVy60wkV6lQ9e64icjyJRib55M7qGv6HVicOM': coverCdn9,
  'kegUvHaA0d7gCNZgnl1VZzEUpjnKHcjREXkDlF9SzE2fC1ZPD6cBAly3I6HlntFuU1YibyG7hicz6Ko34tIZBEgnYLibjLMxeG4vxFplhWV9LY': coverCdn10,
  'kegUvHaA0d7apqKumlWfspyoNs6SGHo9ey9wJuwWxc70Wh9Sjj6tcevOpkibrZsd4YwUA8DzJFsxNdS6ibK7Xq9UrHBfYKGhNtdkC0pO2Jp2Q': coverCdn11,
  'kegUvHaA0d77zcm5tiaZRUzIbEex5OWCohHtCo2CvuNoaJ7cOB1O0kMQFnxys25I13pgCMmG4kaDTgNibjjfeTtNgqAmr6pUljf3WiaY6smP54': coverCdn12,
  'kegUvHaA0d7JaXoUp5ODedn2AjfSfK7H5ic4A9wowkUm3prUiaZ4meSXc3bfWgwZU0LcpfibPNlLjV81VyM2OpohEDG7Ir7nm9b91woMDhhgFw': coverCdn13,
  'kegUvHaA0d5h0mUsUb8jcd5h3RhpRch0SibZ7ADichrlBOibOfNsOAia0FY5rmoqSRkPCUhGXICH2A3nSEZWGlnmGMWWXXb9xOM07bxQoUjoPOs': coverCdn14,
  'xuOicI3dWzXwVkGjnD3Df3WfODEorofbUxbtbo1eIFyXfk2fTiaakyAkGWdAd79YwwqXCgNRHYmXoHFgicugMtpx3ha3brKfptwYob6OLcCjPI': coverCdn15,
  'kegUvHaA0d5bPvXOXyPhp9QXTm6ddX6VSW9E7cbRia4nq2S5X2OPbmWPkuFgB6kDw22ELDPgUJpCdluyCANSWCuUbONU9EAibWQA0Ln2xvtVU': coverCdn16,
  'kegUvHaA0d6lReC10F0XIyvAEkhBt7iapSS1uxmibegWx4GHHibCk2XlFjWY5GEAUmaYDzuvcO4WK3cK6dLjdcxaDUZh5kUS6Uv4XozbaPNoDA': coverCdn17,
  'kegUvHaA0d4YXd2V2Ukh9klXmEB6KlsbmPicvL05malq5BnXTOFSnOXicPlbmDial5dzicgrpdPONEichFGG7kW5OQ5TvDte8LX8Qm3QYt96QGibc': coverCdn18,
  'kegUvHaA0d6mkdLlJjR29iaqngZIw794icWt3pSKsLxiapjodaaIthfLo0uAxshRn8tt8gkTfb9uIyvcojyucbVXGp8vtlH5Pf07WaL1MMKUv8': coverCdn19,
  'kegUvHaA0d7tGrxveJ8YEYe8bH4hH51RDEAIwuTU7nVIYOLrXwYicX6ESqKNc3UsYl0pC6aDDb3dWIzGP9y4fvkPnHqHnMcpvic0FgicJnXC8I': coverCdn20,
  'kegUvHaA0d4OC04YhZh8dKPfrun6kibEYpgb8aHhy6R2le954h5zpV40ubHCN5fTEVX0vnHraliaT0jJTfKqAmfqicGercXdpA9h8nfrjCFMqM': coverCdn21,
  'kegUvHaA0d48IfLh3ROd6YCjkMpzEeHiarlmjIRlpswO4f8hapiaYCzy5Gbeof3IJ2EsibyU2py44ibP01WHgplTZmZKFBvZzq8MFicjUib4NfibiaM': coverCdn22,
  'kegUvHaA0d4yaSStCwFULhBX5Dor7Xgh1D2wEzMoNfWtt3ochGbkaej5kSpkVjB2V0oX6ibswHOicmH7ZxvWwOhmtPfPjQDOM31icecbkZDYco': coverCdn23,
  'kegUvHaA0d74FBqhulic12kCkyzCwebWiauWx8TJHzicXHoOH10U6IbIQZoU3HOiaT3LWB91ppuU7dy5YHzr3Rx1bM3RG3AFKcHSg2OupDlrmmw': coverCdn24,
  'kegUvHaA0d5WGrFA32pSqS6k5HLoq5zuic4JlhrAJhU6LM3icZiabzT2TkLsnO5iafIn3wicjoXfR27qT5PSqd8RR0zaSS03xshWBF6micVTrkqns': coverCdn25,
  'kegUvHaA0d7nyAkWTtaQXlZtMFH4d37k8kEMkgWibGjLAfG2ITFWJmtKZIpOMNdMlFNqsrKnwu3ItjkR81r0BTEOkbNfiax81f3H6kCwFhwSo': coverCdn26,
  'kegUvHaA0d48AV7hwpWoyaNtx1e4TmK4q1KQT9PIPibncWicSibhca9wqJic5UCzmicxAfPYrWUsTEPbyVDzVH1iaBdKV3NIkWIiassC61hzJgseKQ': coverCdn27,
  'kegUvHaA0d4Bkk96IQnKHJakc17at4GvGY4X7fjYpD2UOay2icLUm5jgkLC4ic2viba9K3Sp32Sh0ib8ubyUr97B7Jc5HQx0cOXuwFIL79RbzR0': coverCdn28,
  'kegUvHaA0d6g2XAQUK93P4f1Qn6icWibIFZGZYTiaALD3QFT24tib9I9od6yia67bPfOyibmTDia1wcEbeGLwic07ib14wK5OarhfIiciaGvoaXtFfhxlw': coverCdn29,
  'kegUvHaA0d59rmTpjxZXT1FBep0TtvHlc8hAUR8dHsRNMbzoz2SibrYEBp0qGIZvDIBiaw1dJfCKL4Sqa8TE5h3tzEkFSDWgvZJHE36ccoj3c': coverCdn30,
  'kegUvHaA0d5oCUBibRKHUgludLZiaEiadEkPJZv3XSVaWiaUs5iayTVPWz3sbRu1tOTR0ma8M8tViauULtbURpLbCJzfcl0R8JGhpwQMMoPmyTWfQ': coverCdn31,
  'kegUvHaA0d47YGp6pgW3hYZMMpxlyYImJDLuId77vLjf9m4SXJffzuYl8bhTHjvzCRRTNWnkeNXLkeCKxMV8w2VJt0YbxZMq08Pxpap99Z8': coverCdn32,
  'kegUvHaA0d4X35REVBXUc6eeANXO5iakwibTzGsao3bLJ7ic51r8VL2SbD4NHBUHpyibqXMyOkFIWeALLn2DNTsRYDprWrPSOEf9ITqibX8Fj2KY': coverCdn33,
  'kegUvHaA0d47ejFk5g9iaAdhAM1Ektko0Pevsib99xxwlnibfxcNceudFXX7nNdhsUQ5dVPz4B6wHnhZv09rC1V8Uws5NaBdccCic1uhOCOa4KQ': coverCdn34,
  '_gZZJUU60ZVlN-cM2Ide3g': cover21GZC,
  'x1Ec7R9b4O2Eg096TRvtdQ': cover3M8B,
  'Ak8kwATr9p09uWe3zKoDPQ': coverProWork,
  'j_a92LpIPLc9MirOkPrxZg': coverKSFMianbing,
  'zA-r7wZ_cKtYxjB86CclYw': coverHonghuang,
  'ITl65m1-_K2u0ql7yEyLBw': coverBosch,
  'H-3foXaK4lcSAX1hlMF87Q': coverGLM54,
  'xX7eC4sbN5D25zUqrDlCIA': coverFinanceTutorial,
  'force-dadaohui': coverForceDadaohui,
  'LNu132_Tj-fD1i5_LhUwBQ': coverDouYouJuehuo,
  'f1MLnutf1LcCUznifganlA': coverAIXianfeng,
  'jTu027muQRohZi6K-0Nh5A': coverEduGaoshou,
  'ZsAPoJkDUrgwM7txcTKsig': coverSAP,
  '7eNKyuBG_pAusGvwPeYN4w': coverMoka,
  'gwpuHRMWvJyYcYf_EfBqzQ': coverJianYingPlugin,
  'UdNmYVN8vT6vwCsT1an4fg': coverLuckinPromo,
  'DBdciFZDLvWJPaOyrM7e-Q': coverXingtuPlugin,
  '-Cmu4g55Xs2dm2AITOeeJw': coverJimengPlugin,
  'cgx3JSGfSIy_H4oj9FajxA': coverMedicalMember,
  'xVLZQKir71_HRRQ19_2BwA': coverHonghuangRecap,
  '8rRnNPXqBzBBIfeumkVPQQ': coverAIXianfengContest,
  'emCmwI1Yge8l5rtvcosogA': coverTravelAgency,
  'rjCQjvHheiKdiP73vxgG0g': coverYuntuPlugin,
  'y9A6x2d5jpQwMxlGwup3FA': coverAIColleagueLaunch,
  'rXxJp3oDY_BsYnNOpomZ_w': cover160Badges,
  'RHBdlMiGjH6hVxrsMxckZQ': coverMiniMaxM4,
  '6wGdFiYjL_nYmGoejpaHyA': cover6wGdFiYjLnYmGoejpaHyA,
  'eHLGhVRue4da7ktNdrY2xA': covereHLGhVRue4da7ktNdrY2xA,
  'bxWyo7fuEY9oULxKgfTPiQ': coverbxWyo7fuEY9oULxKgfTPiQ,
  'il3loo23k_vUxm3KeEBg_A': coveril3loo23kvUxm3KeEBgA,
  '0qVnwklBe-dP-Oea5NM1HA': cover0qVnwklBedPOea5NM1HA,
  'WDZjvIbv-_fNnwH0_Ykf5A': coverWDZjvIbvfNnwH0Ykf5A,
  'UCaSCyT0dzTdPUqiXIKr7A': coverUCaSCyT0dzTdPUqiXIKr7A,
  '-rzmirK6aa4wu4ElxX-Dtg': coverrzmirK6aa4wu4ElxXDtg,
  'sRXsTJ3rKIaQ1vgbaadhZg': coversRXsTJ3rKIaQ1vgbaadhZg,
  'JaNBf_Ihl2T_A5i2jGM36g': coverJaNBfIhl2TA5i2jGM36g,
  '51E9KcfeFqbAnuivlNL7IQ': cover51E9KcfeFqbAnuivlNL7IQ,
  'VSmeOulpkX_WZLBcnQBa8A': coverVSmeOulpkXWZLBcnQBa8A,
  'VVzr3Q68WKBDjmfq6WUKPw': coverVVzr3Q68WKBDjmfq6WUKPw,
  'v6QeUdXBvuJnxAoJSmOBKw': coverv6QeUdXBvuJnxAoJSmOBKw,
  'uqOEv7vO6gnhNPn4AglOvQ': coveruqOEv7vO6gnhNPn4AglOvQ,
};

function resolveCoverUrl(url: string): string {
  const videoMatch = url.match(/\/assets\/video-covers\/([A-Za-z0-9.]+)\.jpg$/);
  if (videoMatch && videoCoverMap[videoMatch[1]]) {
    return videoCoverMap[videoMatch[1]];
  }
  const articleMatch = url.match(/\/assets\/article-covers\/([A-Za-z0-9._-]+)\.jpg$/);
  if (articleMatch && articleCoverMap[articleMatch[1]]) {
    return articleCoverMap[articleMatch[1]];
  }
  return url;
}
import { toast } from 'sonner';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { cn } from '@/lib/utils';
import type { ContentItem } from '@shared/api.interface';
import { UniversalLink } from '@lark-apaas/client-toolkit/components/UniversalLink';
import { Image } from '@client/src/components/ui/image';

interface ContentCardProps {
  item: ContentItem;
  onLike: (id: string) => Promise<{ liked: boolean; likeCount: number }>;
}

const categoryLabelMap: Record<string, string> = {
  kol: 'KOL 分享',
  customer: '客户用例',
  product: '产品更新',
  career: '职业用法',
  tutorial: '使用教程',
  other: '其他',
};

function getPrimarySocialLink(item: ContentItem): string {
  return item.socialLinks.length > 0 ? item.socialLinks[0].url : '';
}

const ContentCard = ({ item, onLike }: ContentCardProps) => {
  const [liked, setLiked] = useState(item.liked);
  const [likeCount, setLikeCount] = useState(item.likeCount);
  const [pending, setPending] = useState(false);
  const [coverLoaded, setCoverLoaded] = useState(true);

  const primaryLink = useMemo(() => getPrimarySocialLink(item), [item]);
  const hasPrimaryLink = Boolean(primaryLink);
  const isVideo = item.mediaType === 'video';
  const coverAspect = isVideo ? 'aspect-[3/4]' : 'aspect-[2.35/1]';
  const coverUrl = resolveCoverUrl(item.coverUrl);

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (pending) return;
    setPending(true);
    try {
      const result = await onLike(item.id);
      setLiked(result.liked);
      setLikeCount(result.likeCount);
    } catch (err) {
      toast.error('点赞失败，请稍后重试');
    } finally {
      setPending(false);
    }
  };

  const handleBottomActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const cardBody = (
    <>
      <div className={`relative w-full ${coverAspect} overflow-hidden rounded-t-lg`}>
        {coverUrl && coverLoaded ? (
          <>
            {isVideo ? (
              <Image
                src={coverUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                onError={() => setCoverLoaded(false)}
              />
            ) : (
              <>
                <Image
                  src={coverUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-lg opacity-50"
                  onError={() => setCoverLoaded(false)}
                />
                <Image
                  src={coverUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="relative w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm bg-muted">
            暂无封面
          </div>
        )}
        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
            <div className="w-12 h-12 rounded-full bg-white/95 backdrop-blur flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Play className="w-5 h-5 text-foreground ml-0.5" fill="currentColor" />
            </div>
          </div>
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[calc(100%-24px)]">
          {item.categories.slice(0, 2).map((cat) => (
            <Badge
              key={cat}
              variant="outline"
              className="h-6 px-2 text-[11px] leading-none font-medium bg-white/95 text-foreground border-white/80 shadow-sm backdrop-blur-sm"
            >
              {categoryLabelMap[cat] || cat}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-col p-4 gap-3">
        <h3 className="font-semibold text-foreground text-sm leading-snug break-words line-clamp-2">
          {item.title}
        </h3>

        <div
          className="flex items-center justify-between pt-3 border-t border-border -mx-4 px-4"
          onClick={handleBottomActionClick}
          onMouseDown={handleBottomActionClick}
        >
          <div className="flex items-center gap-1">
            {item.socialLinks.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 text-xs text-muted-foreground gap-1 hover:text-primary hover:bg-primary/5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    查看推文
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {item.socialLinks.map((link, idx) => (
                    <DropdownMenuItem key={idx} asChild>
                      <UniversalLink
                        to={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs"
                      >
                        {link.platform}
                      </UniversalLink>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {item.docLinks.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 text-xs text-muted-foreground gap-1 hover:text-primary hover:bg-primary/5"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    原稿
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {item.docLinks.map((link, idx) => (
                    <DropdownMenuItem key={idx} asChild>
                      <UniversalLink
                        to={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs"
                      >
                        {link.title || '飞书文档'}
                      </UniversalLink>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            disabled={pending}
            className={cn(
              'h-8 px-2.5 text-xs gap-1.5 transition-all rounded-md',
              liked
                ? 'text-primary bg-primary/10 hover:bg-primary/15'
                : 'text-muted-foreground hover:text-primary hover:bg-primary/5',
            )}
            aria-label={liked ? '取消点赞' : '点赞'}
          >
            <Heart className={cn('w-4 h-4', liked && 'fill-current')} />
            {likeCount > 0 && likeCount}
          </Button>
        </div>
      </div>
    </>
  );

  if (hasPrimaryLink) {
    return (
      <UniversalLink
        to={primaryLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group bg-white rounded-lg border border-border overflow-hidden flex flex-col shadow-sm card-hover cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary"
        aria-label={`查看《${item.title}》推文`}
      >
        {cardBody}
      </UniversalLink>
    );
  }

  return (
    <div className="group bg-white rounded-lg border border-border overflow-hidden flex flex-col shadow-sm">
      {cardBody}
    </div>
  );
};

export default ContentCard;
