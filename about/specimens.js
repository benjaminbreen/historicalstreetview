// Crop rectangles are [left, top, width, height] in each entry's sign image.
// Entries without img use media/signs_v2, the images their crops were drawn on.
export const letters = {
  A: [
    { frame: "2022_tokyo_shibuya_rush_f4", sign: 4, size: [136, 83], crop: [86, 14, 32, 50] },
    { frame: "1912_sf_chinatown_f5", sign: 1, size: [198, 135], crop: [84, 63, 29, 49] },
    { frame: "1953_nyc_home_movie_f1", sign: 2, size: [320, 166], crop: [72, 23, 41, 82] },
    { frame: "2022_tokyo_shibuya_rush_f5", sign: 20, img: "media/signs_v3/2022_tokyo_shibuya_rush_f5_s20.webp", size: [125, 55], crop: [82, 4, 30, 46] },  // Tokyo, 2022
    { frame: "1948_mexico_old_mexico_hm_f3", sign: 1, img: "media/signs_v3/1948_mexico_old_mexico_hm_f3_s1.webp", size: [320, 94], crop: [100, 20, 22, 58] },  // Mexico City, 1948
    { frame: "1972_la_broadway_downtown_f2", sign: 1, img: "media/signs_v3/1972_la_broadway_downtown_f2_s1.webp", size: [320, 88], crop: [237, 12, 26, 72] },  // Los Angeles, 1972
    { frame: "1946_amsterdam_klm_f2", sign: 1, img: "media/signs_v3/1946_amsterdam_klm_f2_s1.webp", size: [246, 90], crop: [140, 18, 34, 44] },  // Amsterdam, 1946
    { frame: "1945_nyc_park_avenue_f5", sign: 1, img: "media/signs_v3/1945_nyc_park_avenue_f5_s1.webp", size: [131, 59], crop: [27, 24, 12, 26] },  // New York, 1945
    { frame: "2022_seoul_streets_f1", sign: 1, img: "media/signs_v3/2022_seoul_streets_f1_s1.webp", size: [121, 52], crop: [86, 4, 19, 28] },  // Seoul, 2022
    { frame: "1999_seattle_wto_streets_f2", sign: 1, img: "media/signs_v3/1999_seattle_wto_streets_f2_s1.webp", size: [150, 146], crop: [92, 90, 20, 32] },  // Seattle, 1999
    { frame: "1949_istanbul_nara_f5", sign: 4, img: "media/signs_v3/1949_istanbul_nara_f5_s4.webp", size: [160, 112], crop: [50, 28, 22, 34] },  // Istanbul, 1949
  ],
  B: [
    { frame: "1995_nyc_street_camcorder_f3", sign: 3, size: [160, 176], crop: [43, 40, 69, 108] },
    { frame: "1912_sf_chinatown_f5", sign: 1, size: [198, 135], crop: [52, 62, 34, 50] },
    { frame: "1935_brazil_uruguay_hm_f4", sign: 1, size: [174, 108], crop: [29, 23, 33, 55] },
    { frame: "1895_lyon_place_cordeliers_f1", sign: 1, size: [160, 136], crop: [1, 37, 25, 50] },
    { frame: "1989_sf_folsom_street_f3", sign: 1, img: "media/signs_v3/1989_sf_folsom_street_f3_s1.webp", size: [174, 153], crop: [94, 38, 30, 44] },  // San Francisco, 1989
    { frame: "2023_rome_streets_f2", sign: 2, img: "media/signs_v3/2023_rome_streets_f2_s2.webp", size: [114, 68], crop: [24, 20, 24, 32] },  // Rome, 2023
  ],
  O: [
    { frame: "1987_paris_super8_f3", sign: 1, size: [261, 179], crop: [64, 59, 55, 86] },
    { frame: "2022_paris_streets_f2", sign: 1, size: [160, 51], crop: [43, 8, 32, 28] },
    { frame: "1934_sf_general_strike_f1", sign: 1, size: [160, 248], crop: [82, 27, 50, 82] },
    { frame: "1989_sf_folsom_street_f3", sign: 1, img: "media/signs_v3/1989_sf_folsom_street_f3_s1.webp", size: [174, 153], crop: [44, 36, 40, 44] },  // San Francisco, 1989
    { frame: "1972_la_broadway_downtown_f2", sign: 1, img: "media/signs_v3/1972_la_broadway_downtown_f2_s1.webp", size: [320, 88], crop: [116, 12, 24, 72] },  // Los Angeles, 1972
    { frame: "2022_seoul_streets_f1", sign: 1, img: "media/signs_v3/2022_seoul_streets_f1_s1.webp", size: [121, 52], crop: [59, 13, 15, 24] },  // Seoul, 2022
    { frame: "1999_seattle_wto_streets_f2", sign: 1, img: "media/signs_v3/1999_seattle_wto_streets_f2_s1.webp", size: [150, 146], crop: [95, 30, 17, 22] },  // Seattle, 1999
    { frame: "1969_sf_market_construction_hm_f2", sign: 1, img: "media/signs_v3/1969_sf_market_construction_hm_f2_s1.webp", size: [320, 57], crop: [64, 10, 24, 30] },  // San Francisco, 1969
    { frame: "1901_manchester_street_f5", sign: 2, img: "media/signs_v3/1901_manchester_street_f5_s2.webp", size: [296, 66], crop: [62, 8, 24, 34] },  // Manchester, 1901
    { frame: "1945_nyc_park_avenue_f5", sign: 3, img: "media/signs_v3/1945_nyc_park_avenue_f5_s3.webp", size: [189, 59], crop: [92, 20, 18, 26] },  // New York, 1945
  ],
  U: [
    { frame: "2022_paris_streets_f2", sign: 1, size: [160, 51], crop: [73, 11, 29, 29] },
    { frame: "1934_sf_general_strike_f3", sign: 4, size: [204, 58], crop: [72, 11, 24, 24] },
    { frame: "1987_paris_super8_f3", sign: 1, size: [261, 179], crop: [99, 34, 52, 84] },
    { frame: "1948_mexico_old_mexico_hm_f3", sign: 1, img: "media/signs_v3/1948_mexico_old_mexico_hm_f3_s1.webp", size: [320, 94], crop: [83, 22, 18, 55] },  // Mexico City, 1948
    { frame: "2023_amsterdam_streets_f3", sign: 12, img: "media/signs_v3/2023_amsterdam_streets_f3_s12.webp", size: [160, 165], crop: [60, 78, 19, 34] },  // Amsterdam, 2023
    { frame: "1949_istanbul_nara_f5", sign: 4, img: "media/signs_v3/1949_istanbul_nara_f5_s4.webp", size: [160, 112], crop: [91, 28, 20, 34] },  // Istanbul, 1949
    { frame: "1945_nyc_park_avenue_f5", sign: 3, img: "media/signs_v3/1945_nyc_park_avenue_f5_s3.webp", size: [189, 59], crop: [70, 22, 18, 26] },  // New York, 1945
  ],
  T: [
    { frame: "2002_bangkok_streets_f3", sign: 1, size: [113, 62], crop: [37, 14, 16, 29] },
    { frame: "1982_sf_street_vending_f1", sign: 2, size: [320, 125], crop: [162, 32, 40, 66] },
    { frame: "1933_tijuana_tourists_f1", sign: 1, size: [320, 116], crop: [103, 19, 46, 46] },
    { frame: "2002_bangkok_streets_f1", sign: 1, img: "media/signs_v3/2002_bangkok_streets_f1_s1.webp", size: [164, 66], crop: [37, 16, 18, 34] },  // Bangkok, 2002
    { frame: "2023_amsterdam_streets_f3", sign: 12, img: "media/signs_v3/2023_amsterdam_streets_f3_s12.webp", size: [160, 165], crop: [100, 78, 22, 34] },  // Amsterdam, 2023
    { frame: "1974_huntington_beach_f1", sign: 1, img: "media/signs_v3/1974_huntington_beach_f1_s1.webp", size: [122, 82], crop: [22, 30, 14, 24] },  // Huntington Beach, 1974
    { frame: "1999_seattle_wto_streets_f2", sign: 1, img: "media/signs_v3/1999_seattle_wto_streets_f2_s1.webp", size: [150, 146], crop: [76, 30, 16, 22] },  // Seattle, 1999
    { frame: "1999_seattle_wto_streets_f2", sign: 1, img: "media/signs_v3/1999_seattle_wto_streets_f2_s1.webp", size: [150, 146], crop: [112, 90, 16, 32] },  // Seattle, 1999
    { frame: "1969_sf_market_construction_hm_f2", sign: 1, img: "media/signs_v3/1969_sf_market_construction_hm_f2_s1.webp", size: [320, 57], crop: [246, 10, 20, 30] },  // San Francisco, 1969
  ],
};
