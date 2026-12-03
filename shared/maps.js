// Authentic CubeShot.io map & biome definitions extracted for multiplayer simulation and Three.js rendering.
export const BIOMES = [
  {
    "name": "Snow",
    "sky": 15727359,
    "fog": 15397375,
    "re": 800,
    "Kt": 16777215,
    "ambient": 12041673,
    "terrain": 15397631
  },
  {
    "name": "Desert",
    "sky": 14477549,
    "fog": 11447982,
    "re": 950,
    "Kt": 16777215,
    "ambient": 11511205,
    "terrain": 14204569
  }
];

export const MAPS = [
  {
    "id": "cubetown",
    "name": "CubeTown",
    "biome": 1,
    "sky": "#dce8ed",
    "fog": "#8d9aa0",
    "fogFar": 2000,
    "lightColor": "#f2f8fc",
    "ambient": "#97a0a8",
    "shadScale": 270,
    "spawns": [
      [
        -237,
        0,
        -124
      ],
      [
        -81,
        0,
        223
      ],
      [
        73,
        0,
        -224
      ],
      [
        19,
        0,
        -189
      ],
      [
        244,
        0,
        133
      ],
      [
        171,
        36,
        -184
      ],
      [
        -186,
        36,
        231
      ],
      [
        -91,
        0,
        -104
      ]
    ],
    "objs": [
      {
        "kind": "PLANE",
        "tex": "DEFAULT",
        "p": [
          0,
          0,
          0
        ],
        "s": [
          573,
          0.00001,
          531
        ],
        "v": 1,
        "ter": 1
      },
      {
        "kind": "PLANE",
        "tex": "DEFAULT",
        "p": [
          0,
          0,
          0
        ],
        "s": [
          573,
          0.00001,
          531
        ],
        "v": 1
      },
      {
        "kind": "PLANE",
        "tex": "DEFAULT",
        "p": [
          0,
          0,
          0
        ],
        "s": [
          573,
          0.00001,
          531
        ],
        "v": 1
      },
      {
        "kind": "PLANE",
        "tex": "DEFAULT",
        "p": [
          0,
          0,
          0
        ],
        "s": [
          573,
          0.00001,
          531
        ],
        "v": 1
      },
      {
        "kind": "PLANE",
        "tex": "DEFAULT",
        "p": [
          0,
          0,
          0
        ],
        "s": [
          573,
          0.00001,
          531
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -74,
          0,
          -201
        ],
        "s": [
          404,
          76,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -186,
          0,
          0
        ],
        "s": [
          22,
          22,
          250
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -142,
          0,
          -10
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          26,
          0,
          173
        ],
        "s": [
          4,
          26,
          46
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -7,
          0,
          -169
        ],
        "s": [
          4,
          26,
          55
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          0,
          65
        ],
        "s": [
          70,
          92,
          70
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          0,
          -65
        ],
        "s": [
          70,
          80,
          70
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -65,
          0,
          65
        ],
        "s": [
          70,
          58,
          70
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -65,
          0,
          -65
        ],
        "s": [
          70,
          118,
          70
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -106,
          0,
          -100
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          17,
          0,
          160
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          39,
          0,
          -106
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -24,
          0,
          78
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          40,
          0,
          -24
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -141,
          0,
          -190
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -16,
          0,
          -189
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "VEHICLE",
        "tex": "SANDWALL",
        "p": [
          -67,
          0,
          110
        ],
        "s": [
          51,
          14.5,
          20
        ],
        "col": 1
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -107,
          0,
          -84
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          -96,
          0,
          -26
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          -116,
          0,
          -98
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          -171,
          0,
          71
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          170,
          0,
          -121
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          104,
          0,
          36
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          99,
          0,
          190
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "VEHICLE",
        "tex": "SANDWALL",
        "p": [
          162,
          0,
          -1
        ],
        "s": [
          20,
          14.5,
          51
        ],
        "r": [
          0,
          -1.57,
          0
        ],
        "col": 1
      },
      {
        "kind": "STACK",
        "tex": "SANDWALL",
        "p": [
          108,
          0,
          -79
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "SANDWALL",
        "p": [
          167,
          0,
          107
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "SANDWALL",
        "p": [
          -108,
          0,
          87
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "SANDWALL",
        "p": [
          -155,
          0,
          -190
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -130,
          0,
          -10
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -142,
          12,
          -10
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -142,
          0,
          -22
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "LADDER",
        "tex": "FLOOR",
        "p": [
          186,
          0,
          126
        ],
        "s": [
          8,
          24,
          2
        ],
        "d": 1
      },
      {
        "kind": "STACK",
        "tex": "SANDWALL",
        "p": [
          -190,
          0,
          131
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          90,
          81,
          65
        ],
        "s": [
          4,
          4,
          88
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          65,
          81,
          65
        ],
        "s": [
          4,
          4,
          88
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          40,
          81,
          65
        ],
        "s": [
          4,
          4,
          88
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          65,
          81,
          65
        ],
        "s": [
          88,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          65,
          81,
          88
        ],
        "s": [
          88,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          65,
          81,
          40
        ],
        "s": [
          88,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          65,
          69,
          -64
        ],
        "s": [
          4,
          4,
          88
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          89,
          69,
          -64
        ],
        "s": [
          4,
          4,
          88
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          40,
          69,
          -64
        ],
        "s": [
          4,
          4,
          88
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          65,
          69,
          -43
        ],
        "s": [
          88,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          65,
          69,
          -91
        ],
        "s": [
          88,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          65,
          69,
          -66
        ],
        "s": [
          88,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          94,
          92,
          35
        ],
        "s": [
          12,
          6,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          94,
          92,
          90
        ],
        "s": [
          12,
          4,
          20
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          36,
          92,
          37
        ],
        "s": [
          12,
          4,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          37,
          92,
          93
        ],
        "s": [
          14,
          6,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          37,
          80,
          -37
        ],
        "s": [
          14,
          6,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          37,
          80,
          -90
        ],
        "s": [
          14,
          6,
          20
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          95,
          80,
          -90
        ],
        "s": [
          10,
          8,
          20
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          92,
          80,
          -38
        ],
        "s": [
          16,
          6,
          16
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          98,
          92,
          58
        ],
        "s": [
          4,
          6,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          32,
          92,
          66
        ],
        "s": [
          4,
          4,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          64,
          92,
          32
        ],
        "s": [
          18,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          61,
          92,
          98
        ],
        "s": [
          22,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          98,
          80,
          -66
        ],
        "s": [
          4,
          6,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          32,
          80,
          -59
        ],
        "s": [
          4,
          6,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          71,
          80,
          -98
        ],
        "s": [
          18,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          64,
          80,
          -32
        ],
        "s": [
          18,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          51,
          65
        ],
        "s": [
          72,
          20,
          6
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          42,
          -65
        ],
        "s": [
          72,
          20,
          6
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          42,
          -65
        ],
        "s": [
          6,
          20,
          72
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          51,
          65
        ],
        "s": [
          6,
          20,
          72
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          47,
          65
        ],
        "s": [
          76,
          4,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          38,
          -65
        ],
        "s": [
          76,
          4,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          47,
          65
        ],
        "s": [
          10,
          4,
          76
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          38,
          -65
        ],
        "s": [
          10,
          4,
          76
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          98,
          0,
          -137
        ],
        "s": [
          4,
          20,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          96,
          4,
          -121
        ],
        "s": [
          2,
          6,
          40
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          98,
          0,
          -102
        ],
        "s": [
          4,
          22,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          96,
          12,
          -121
        ],
        "s": [
          2,
          6,
          40
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -65,
          96,
          -65
        ],
        "s": [
          92,
          2,
          92
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -65,
          92,
          -66
        ],
        "s": [
          94,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -65,
          92,
          -37
        ],
        "s": [
          94,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -65,
          92,
          -94
        ],
        "s": [
          94,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -66,
          92,
          -65
        ],
        "s": [
          4,
          4,
          94
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -39,
          92,
          -65
        ],
        "s": [
          4,
          4,
          94
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -94,
          92,
          -65
        ],
        "s": [
          4,
          4,
          94
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -66,
          72,
          -65
        ],
        "s": [
          4,
          4,
          110
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -66,
          68,
          -104
        ],
        "s": [
          2,
          2,
          12
        ],
        "r": [
          0.7,
          0,
          0
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -66,
          68,
          -27
        ],
        "s": [
          2,
          2,
          12
        ],
        "r": [
          -0.7,
          0,
          0
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -7,
          26,
          -191
        ],
        "s": [
          4,
          6,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -7,
          26,
          -179
        ],
        "s": [
          4,
          2,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          26,
          26,
          187
        ],
        "s": [
          4,
          4,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          26,
          26,
          159
        ],
        "s": [
          4,
          2,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -37,
          118,
          -37
        ],
        "s": [
          14,
          6,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -89,
          118,
          -37
        ],
        "s": [
          22,
          6,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -93,
          118,
          -91
        ],
        "s": [
          14,
          6,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -36,
          118,
          -93
        ],
        "s": [
          12,
          4,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -69,
          118,
          -98
        ],
        "s": [
          18,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -61,
          118,
          -32
        ],
        "s": [
          18,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -97,
          118,
          -62
        ],
        "s": [
          6,
          4,
          16
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -33,
          118,
          -72
        ],
        "s": [
          6,
          4,
          16
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -169,
          0,
          106
        ],
        "s": [
          8,
          2,
          8
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -168,
          -1,
          59
        ],
        "s": [
          8,
          2,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -67,
          0,
          105
        ],
        "s": [
          4,
          2,
          6
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          25,
          0,
          87
        ],
        "s": [
          8,
          4,
          6
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -41,
          0,
          -24
        ],
        "s": [
          8,
          2,
          8
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -26,
          0,
          -42
        ],
        "s": [
          4,
          2,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -56,
          0,
          -26
        ],
        "s": [
          4,
          2,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          74,
          0,
          104
        ],
        "s": [
          4,
          2,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -170,
          0,
          48
        ],
        "s": [
          4,
          2,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -26,
          0,
          91
        ],
        "s": [
          4,
          2,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -85,
          0,
          26
        ],
        "s": [
          4,
          2,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -24,
          0,
          -71
        ],
        "s": [
          8,
          2,
          8
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -95,
          58,
          36
        ],
        "s": [
          8,
          26,
          8
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -32,
          58,
          85
        ],
        "s": [
          4,
          12,
          30
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -55,
          58,
          98
        ],
        "s": [
          42,
          12,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -98,
          58,
          73
        ],
        "s": [
          4,
          4,
          24
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -39,
          58,
          32
        ],
        "s": [
          18,
          6,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -32,
          58,
          41
        ],
        "s": [
          4,
          10,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -38,
          58,
          92
        ],
        "s": [
          8,
          34,
          8
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          65,
          0,
          107
        ],
        "s": [
          12,
          10,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -106,
          0,
          50
        ],
        "s": [
          8,
          2,
          8
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          56,
          0,
          -26
        ],
        "s": [
          12,
          2,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -116,
          76,
          201
        ],
        "s": [
          38,
          6,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -49,
          76,
          201
        ],
        "s": [
          48,
          6,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          38,
          76,
          201
        ],
        "s": [
          28,
          4,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          141,
          76,
          201
        ],
        "s": [
          42,
          6,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          48,
          76,
          -201
        ],
        "s": [
          58,
          8,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -56,
          76,
          -201
        ],
        "s": [
          42,
          4,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -162,
          76,
          -201
        ],
        "s": [
          38,
          8,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -203,
          76,
          -135
        ],
        "s": [
          12,
          8,
          44
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -203,
          76,
          -44
        ],
        "s": [
          12,
          6,
          36
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -203,
          76,
          62
        ],
        "s": [
          12,
          8,
          42
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -203,
          76,
          142
        ],
        "s": [
          12,
          6,
          36
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          202,
          76,
          -123
        ],
        "s": [
          12,
          8,
          40
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          202,
          76,
          -43
        ],
        "s": [
          12,
          8,
          34
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          202,
          76,
          48
        ],
        "s": [
          12,
          6,
          26
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          202,
          76,
          134
        ],
        "s": [
          12,
          8,
          52
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -92,
          58,
          92
        ],
        "s": [
          8,
          10,
          8
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          185,
          0,
          0
        ],
        "s": [
          22,
          22,
          250
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -177,
          22,
          0
        ],
        "s": [
          4,
          8,
          250
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -177,
          30,
          115
        ],
        "s": [
          4,
          4,
          20
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -177,
          30,
          63
        ],
        "s": [
          4,
          2,
          22
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -177,
          30,
          28
        ],
        "s": [
          4,
          4,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -177,
          30,
          -35
        ],
        "s": [
          4,
          2,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -177,
          30,
          -84
        ],
        "s": [
          4,
          2,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -177,
          30,
          -119
        ],
        "s": [
          4,
          4,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          176,
          22,
          0
        ],
        "s": [
          4,
          8,
          250
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          48,
          0,
          186
        ],
        "s": [
          2,
          25,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          67,
          24,
          190
        ],
        "s": [
          42,
          2,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          176,
          30,
          -116
        ],
        "s": [
          4,
          4,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          176,
          30,
          -72
        ],
        "s": [
          4,
          2,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          176,
          30,
          -23
        ],
        "s": [
          4,
          4,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          176,
          30,
          22
        ],
        "s": [
          4,
          2,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          176,
          30,
          75
        ],
        "s": [
          4,
          4,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          176,
          30,
          116
        ],
        "s": [
          4,
          4,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -66,
          0,
          109
        ],
        "s": [
          42.5,
          8,
          16
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          163,
          0,
          0
        ],
        "s": [
          16,
          8,
          43
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          163,
          7,
          4
        ],
        "s": [
          16,
          8,
          24
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -59,
          7,
          109
        ],
        "s": [
          24,
          8,
          16
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -65,
          62,
          -65
        ],
        "s": [
          72,
          20,
          6
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -65,
          58,
          -65
        ],
        "s": [
          76,
          4,
          10
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          -1,
          0,
          -179
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          25,
          0,
          -92
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "STACK",
        "tex": "SANDWALL",
        "p": [
          -73,
          0,
          190
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -188,
          22,
          0
        ],
        "s": [
          18,
          2,
          252
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          187,
          22,
          0
        ],
        "s": [
          18,
          2,
          252
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -16,
          0,
          -276
        ],
        "s": [
          46,
          166,
          50
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -30,
          166,
          -258
        ],
        "s": [
          18,
          4,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -2,
          166,
          -258
        ],
        "s": [
          18,
          6,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -33,
          166,
          -294
        ],
        "s": [
          12,
          4,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -1,
          166,
          -294
        ],
        "s": [
          16,
          4,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -17,
          127,
          -248
        ],
        "s": [
          2,
          20,
          6
        ],
        "r": [
          0,
          1.57,
          0
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -95,
          0,
          192
        ],
        "s": [
          8,
          72,
          8
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -95,
          64,
          172
        ],
        "s": [
          6,
          6,
          40
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -95,
          58,
          182
        ],
        "s": [
          4,
          4,
          20
        ],
        "r": [
          0.7,
          0,
          0
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          78,
          0,
          106
        ],
        "s": [
          2,
          26,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          92,
          25,
          93
        ],
        "s": [
          32,
          2,
          30
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          106,
          0,
          106
        ],
        "s": [
          2,
          26,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          106,
          0,
          80
        ],
        "s": [
          2,
          26,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -203,
          0,
          52
        ],
        "s": [
          12,
          76,
          388
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          68,
          0,
          201
        ],
        "s": [
          420,
          76,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          233,
          76,
          201
        ],
        "s": [
          34,
          6,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -203,
          0,
          -184
        ],
        "s": [
          12,
          76,
          24
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          202,
          30,
          157
        ],
        "s": [
          12,
          46,
          30
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -203,
          30,
          -157
        ],
        "s": [
          12,
          46,
          30
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          202,
          0,
          184
        ],
        "s": [
          12,
          76,
          24
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -203,
          0,
          -165
        ],
        "s": [
          2,
          30,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -197,
          0,
          -143
        ],
        "s": [
          14,
          30,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          202,
          0,
          149
        ],
        "s": [
          2,
          30,
          14
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          196,
          0,
          171
        ],
        "s": [
          14,
          30,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -231,
          76,
          -201
        ],
        "s": [
          20,
          8,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -193,
          64,
          28
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -193,
          64,
          81
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -193,
          64,
          131
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -193,
          64,
          -22
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -193,
          64,
          -72
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -193,
          64,
          -115
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          192,
          64,
          -115
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          192,
          64,
          -73
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          192,
          64,
          -32
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          192,
          64,
          11
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          192,
          64,
          54
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          192,
          64,
          96
        ],
        "s": [
          8,
          4,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          187,
          0,
          125
        ],
        "s": [
          12,
          22,
          2
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -170,
          34,
          217
        ],
        "s": [
          56,
          2,
          58
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -184,
          0,
          198
        ],
        "s": [
          26,
          22,
          6
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -203,
          76,
          216
        ],
        "s": [
          12,
          6,
          28
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -131,
          0,
          251
        ],
        "s": [
          156,
          76,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -46,
          0,
          231
        ],
        "s": [
          14,
          76,
          50
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -194,
          0,
          191
        ],
        "s": [
          4,
          40,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -145,
          0,
          191
        ],
        "s": [
          4,
          38,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -145,
          0,
          243
        ],
        "s": [
          4,
          40,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -194,
          0,
          243
        ],
        "s": [
          4,
          40,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -191,
          22,
          198
        ],
        "s": [
          12,
          4,
          6
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -145,
          0,
          201
        ],
        "s": [
          6,
          18,
          6
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -171,
          76,
          251
        ],
        "s": [
          38,
          6,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -46,
          76,
          230
        ],
        "s": [
          14,
          6,
          28
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -95,
          76,
          251
        ],
        "s": [
          24,
          6,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          162,
          34,
          -191
        ],
        "s": [
          68,
          2,
          68
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          131,
          0,
          -160
        ],
        "s": [
          4,
          48,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          193,
          0,
          -160
        ],
        "s": [
          4,
          48,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          193,
          0,
          -222
        ],
        "s": [
          4,
          34,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          131,
          0,
          -222
        ],
        "s": [
          4,
          38,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          131,
          0,
          -203
        ],
        "s": [
          6,
          24,
          6
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          137,
          0,
          -203
        ],
        "s": [
          6,
          2,
          6
        ]
      },
      {
        "kind": "LADDER",
        "tex": "FLOOR",
        "p": [
          119,
          0,
          -206
        ],
        "s": [
          2,
          55,
          10
        ],
        "d": 3
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          125,
          0,
          -254
        ],
        "s": [
          142,
          76,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          49,
          0,
          -233
        ],
        "s": [
          10,
          76,
          54
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          202,
          76,
          -217
        ],
        "s": [
          12,
          8,
          40
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          166,
          76,
          -254
        ],
        "s": [
          26,
          8,
          10
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          93,
          76,
          -254
        ],
        "s": [
          44,
          8,
          10
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          133,
          36,
          -202
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          -194,
          36,
          197
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "STACK",
        "tex": "SANDWALL",
        "p": [
          -188,
          0,
          212
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          109,
          0,
          -189
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -270,
          0,
          -146
        ],
        "s": [
          12,
          76,
          104
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -243,
          0,
          -90
        ],
        "s": [
          68,
          76,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          243,
          0,
          88
        ],
        "s": [
          70,
          76,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          271,
          0,
          145
        ],
        "s": [
          14,
          76,
          112
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          214,
          0,
          112
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          214,
          12,
          100
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          214,
          0,
          100
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          226,
          0,
          100
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          258,
          0,
          190
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          246,
          0,
          190
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          258,
          0,
          178
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          258,
          12,
          190
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          260,
          0,
          168
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          260,
          0,
          99
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          212,
          0,
          192
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -130,
          0,
          -178
        ],
        "s": [
          4,
          40,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -178,
          0,
          -178
        ],
        "s": [
          4,
          40,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -154,
          35,
          -186
        ],
        "s": [
          56,
          2,
          22
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -258,
          0,
          -190
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -215,
          0,
          -102
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          -261,
          0,
          -144
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          152,
          0,
          -244
        ],
        "s": [
          8,
          2,
          8
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          191,
          0,
          -175
        ],
        "s": [
          8,
          2,
          6
        ],
        "r": [
          0,
          1.57,
          0
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -137,
          0,
          193
        ],
        "s": [
          8,
          2,
          6
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -176,
          0,
          240
        ],
        "s": [
          8,
          2,
          8
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -216,
          0,
          -138
        ],
        "s": [
          8,
          2,
          8
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          138,
          36,
          -190
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          162,
          39,
          -157
        ],
        "s": [
          68,
          6,
          2
        ]
      },
      {
        "kind": "LADDER",
        "tex": "FLOOR",
        "p": [
          -134,
          0,
          246
        ],
        "s": [
          12,
          58,
          2
        ],
        "d": 3
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          86,
          0,
          186
        ],
        "s": [
          2,
          25,
          2
        ]
      },
      {
        "kind": "LADDER",
        "tex": "FLOOR",
        "p": [
          -188,
          0,
          -195
        ],
        "s": [
          8,
          47,
          2
        ],
        "d": 1
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          -59,
          0,
          240
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          202,
          0,
          -56
        ],
        "s": [
          12,
          76,
          396
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          189,
          0,
          -133
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "SANDWALL",
        "p": [
          104,
          27,
          88
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          48,
          0,
          195
        ],
        "s": [
          2,
          25,
          2
        ],
        "r": [
          0,
          0.01,
          -0.01
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          86,
          0,
          195
        ],
        "s": [
          2,
          25,
          2
        ]
      },
      {
        "kind": "CRATE",
        "tex": "SANDWALL",
        "p": [
          2,
          0,
          -189
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "LADDER",
        "tex": "FLOOR",
        "p": [
          -187,
          -3,
          -126
        ],
        "s": [
          2,
          27,
          4
        ],
        "d": 3
      },
      {
        "kind": "CUBE",
        "tex": "SANDWALL",
        "p": [
          -111,
          0,
          -92
        ],
        "s": [
          32,
          26,
          4
        ]
      }
    ]
  },
  {
    "id": "temple",
    "name": "Temple",
    "biome": 0,
    "sky": null,
    "fog": null,
    "fogFar": null,
    "lightColor": null,
    "ambient": null,
    "shadScale": 380,
    "spawns": [
      [
        332,
        0,
        52
      ],
      [
        255,
        0,
        215
      ],
      [
        41,
        0,
        -271
      ],
      [
        -309,
        0,
        -216
      ],
      [
        -307,
        0,
        108
      ],
      [
        94,
        0,
        -361
      ],
      [
        263,
        0,
        -217
      ],
      [
        -103,
        0,
        227
      ],
      [
        332,
        0,
        -53
      ]
    ],
    "objs": [
      {
        "kind": "PLANE",
        "tex": "PLANE",
        "p": [
          0,
          0,
          0
        ],
        "s": [
          751,
          0,
          921
        ],
        "v": 1,
        "ter": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -354,
          0,
          0
        ],
        "s": [
          12,
          76,
          500
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          354,
          0,
          0
        ],
        "s": [
          12,
          76,
          500
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          0,
          0,
          257
        ],
        "s": [
          700,
          76,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -1,
          0,
          0
        ],
        "s": [
          50,
          26,
          46
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -2,
          30,
          0
        ],
        "s": [
          28,
          44,
          28
        ],
        "da": 1.1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -2,
          26,
          0
        ],
        "s": [
          38,
          4,
          36
        ],
        "da": 1.04
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          -75,
          0,
          -43
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          261,
          0,
          241
        ],
        "s": [
          174,
          70,
          14
        ],
        "da": 0.88
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          230,
          0,
          173
        ],
        "s": [
          112,
          70,
          46
        ],
        "da": 0.88
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          258,
          0,
          111
        ],
        "s": [
          56,
          70,
          78
        ],
        "da": 0.88
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          340,
          0,
          -153
        ],
        "s": [
          16,
          74,
          162
        ],
        "da": 1.3
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          253,
          40,
          215
        ],
        "s": [
          158,
          30,
          38
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          227,
          0,
          -173
        ],
        "s": [
          118,
          74,
          46
        ],
        "da": 1.28
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          258,
          0,
          -241
        ],
        "s": [
          180,
          74,
          14
        ],
        "da": 1.28
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          318,
          0,
          153
        ],
        "s": [
          64,
          70,
          162
        ],
        "da": 0.88
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          309,
          40,
          -134
        ],
        "s": [
          46,
          34,
          124
        ],
        "da": 1.26
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          250,
          40,
          -215
        ],
        "s": [
          164,
          34,
          38
        ],
        "da": 1.28
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -230,
          0,
          -173
        ],
        "s": [
          112,
          90,
          46
        ],
        "da": 1.21
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -261,
          0,
          -274
        ],
        "s": [
          174,
          90,
          80
        ],
        "da": 1.17
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -342,
          0,
          -153
        ],
        "s": [
          20,
          90,
          162
        ],
        "da": 1.21
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -309,
          40,
          -134
        ],
        "s": [
          46,
          50,
          124
        ],
        "da": 1.21
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -253,
          40,
          -215
        ],
        "s": [
          158,
          50,
          38
        ],
        "da": 1.19
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -253,
          0,
          199
        ],
        "s": [
          158,
          84,
          98
        ],
        "da": 1.37
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -340,
          0,
          153
        ],
        "s": [
          16,
          84,
          162
        ],
        "da": 1.37
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -309,
          40,
          111
        ],
        "s": [
          46,
          44,
          78
        ],
        "da": 1.37
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          7,
          0,
          -195
        ],
        "s": [
          182,
          86,
          106
        ],
        "da": 1.23
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          75,
          0,
          195
        ],
        "s": [
          82,
          94,
          106
        ],
        "da": 1.21
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -134,
          0,
          -85
        ],
        "s": [
          68,
          94,
          24
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          258,
          0,
          -111
        ],
        "s": [
          56,
          74,
          78
        ],
        "da": 1.28
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -258,
          0,
          -111
        ],
        "s": [
          56,
          54,
          78
        ],
        "da": 1.06
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -258,
          0,
          111
        ],
        "s": [
          56,
          84,
          78
        ],
        "da": 1.37
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -73,
          -1,
          147
        ],
        "s": [
          132,
          78,
          114
        ],
        "da": 1.39
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          156,
          0,
          -74
        ],
        "s": [
          44,
          150,
          50
        ],
        "da": 1.41
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          11,
          0,
          -136
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          181,
          0,
          146
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          193,
          0,
          144
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          182,
          0,
          -78
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -90,
          0,
          -176
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          104,
          0,
          99
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -275,
          0,
          -202
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          -291,
          0,
          124
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -89,
          0,
          -45
        ],
        "s": [
          22,
          96,
          116
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -115,
          0,
          70
        ],
        "s": [
          118,
          88,
          40
        ],
        "da": 1.1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -151,
          0,
          7
        ],
        "s": [
          34,
          70,
          86
        ],
        "da": 1.32
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          92,
          0,
          -72
        ],
        "s": [
          84,
          82,
          38
        ],
        "da": 1.1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          89,
          0,
          51
        ],
        "s": [
          22,
          70,
          88
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          135,
          0,
          81
        ],
        "s": [
          70,
          70,
          28
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          283,
          0,
          -1
        ],
        "s": [
          132,
          100,
          70
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -317,
          0,
          0
        ],
        "s": [
          64,
          104,
          66
        ],
        "da": 1.48
      },
      {
        "kind": "LADDER",
        "tex": "WALL",
        "p": [
          116,
          0,
          196
        ],
        "s": [
          2,
          62,
          12
        ],
        "d": 0
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          90,
          48,
          159
        ],
        "s": [
          78,
          2,
          60
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          170,
          0,
          102
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          106,
          0,
          24
        ],
        "s": [
          4,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -49,
          0,
          82
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -70,
          0,
          -97
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          38,
          0,
          -84
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -235,
          0,
          27
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -178,
          0,
          42
        ],
        "s": [
          8,
          2,
          4
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -174,
          0,
          -75
        ],
        "s": [
          4,
          2,
          10
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -167,
          0,
          -178
        ],
        "s": [
          10,
          2,
          10
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          69,
          0,
          93
        ],
        "s": [
          8,
          2,
          4
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          36,
          0,
          -29
        ],
        "s": [
          10,
          2,
          6
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -191,
          0,
          143
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -220,
          0,
          -136
        ],
        "s": [
          10,
          6,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -209,
          0,
          -140
        ],
        "s": [
          4,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -224,
          0,
          -120
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -107,
          0,
          -104
        ],
        "s": [
          10,
          2,
          6
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          163,
          0,
          -149
        ],
        "s": [
          8,
          2,
          4
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          291,
          -1,
          -197
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -340,
          0,
          40
        ],
        "s": [
          8,
          2,
          6
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -168,
          0,
          188
        ],
        "s": [
          8,
          2,
          14
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -32,
          48,
          -174
        ],
        "s": [
          130,
          2,
          90
        ]
      },
      {
        "kind": "LADDER",
        "tex": "WALL",
        "p": [
          -84,
          0,
          -225
        ],
        "s": [
          2,
          62,
          10
        ],
        "d": 2
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          63,
          46,
          135
        ],
        "s": [
          2,
          2,
          14
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          88,
          46,
          135
        ],
        "s": [
          2,
          2,
          14
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          110,
          46,
          135
        ],
        "s": [
          2,
          2,
          14
        ],
        "da": 0.79,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          123,
          46,
          146
        ],
        "s": [
          14,
          2,
          2
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          123,
          46,
          163
        ],
        "s": [
          14,
          2,
          2
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          123,
          46,
          184
        ],
        "s": [
          14,
          2,
          2
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -38,
          46,
          -135
        ],
        "s": [
          2,
          2,
          14
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -69,
          46,
          -135
        ],
        "s": [
          2,
          2,
          14
        ],
        "da": 0.82,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -91,
          46,
          -149
        ],
        "s": [
          14,
          2,
          2
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -91,
          46,
          -175
        ],
        "s": [
          14,
          2,
          2
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -91,
          46,
          -201
        ],
        "s": [
          14,
          2,
          2
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -8,
          46,
          -135
        ],
        "s": [
          2,
          2,
          14
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          24,
          46,
          -135
        ],
        "s": [
          2,
          2,
          14
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          7,
          86,
          -195
        ],
        "s": [
          192,
          10,
          116
        ],
        "da": 0.99
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          75,
          92,
          195
        ],
        "s": [
          94,
          8,
          118
        ],
        "da": 0.79
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          156,
          107,
          -74
        ],
        "s": [
          52,
          4,
          10
        ],
        "da": 0.95,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          156,
          111,
          -74
        ],
        "s": [
          46,
          24,
          6
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          156,
          107,
          -74
        ],
        "s": [
          10,
          4,
          56
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          156,
          111,
          -74
        ],
        "s": [
          6,
          24,
          52
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          139,
          150,
          -93
        ],
        "s": [
          10,
          6,
          12
        ],
        "da": 1.41,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          138,
          150,
          -56
        ],
        "s": [
          8,
          6,
          14
        ],
        "da": 1.41,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          136,
          150,
          -74
        ],
        "s": [
          4,
          6,
          8
        ],
        "da": 1.41,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          176,
          150,
          -93
        ],
        "s": [
          4,
          6,
          12
        ],
        "da": 1.41,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          176,
          150,
          -74
        ],
        "s": [
          4,
          4,
          16
        ],
        "da": 1.41,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          169,
          150,
          -52
        ],
        "s": [
          18,
          6,
          6
        ],
        "da": 1.41,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          149,
          150,
          -52
        ],
        "s": [
          6,
          4,
          6
        ],
        "da": 1.41,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          159,
          150,
          -96
        ],
        "s": [
          14,
          6,
          6
        ],
        "da": 1.41,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          94,
          82,
          -72
        ],
        "s": [
          94,
          6,
          44
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          232,
          74,
          -136
        ],
        "s": [
          4,
          6,
          20
        ],
        "da": 1.28,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          232,
          74,
          -103
        ],
        "s": [
          4,
          4,
          18
        ],
        "da": 1.28,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          239,
          74,
          -76
        ],
        "s": [
          18,
          4,
          8
        ],
        "da": 1.28,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          270,
          74,
          -74
        ],
        "s": [
          18,
          6,
          4
        ],
        "da": 1.28,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          298,
          74,
          -74
        ],
        "s": [
          14,
          6,
          4
        ],
        "da": 1.28,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          326,
          74,
          -74
        ],
        "s": [
          22,
          4,
          4
        ],
        "da": 1.28,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          204,
          74,
          -152
        ],
        "s": [
          18,
          6,
          4
        ],
        "da": 1.28,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          174,
          74,
          -158
        ],
        "s": [
          12,
          6,
          16
        ],
        "da": 1.28,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          171,
          74,
          -188
        ],
        "s": [
          6,
          4,
          16
        ],
        "da": 1.28,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          171,
          74,
          -228
        ],
        "s": [
          6,
          6,
          24
        ],
        "da": 1.28,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          98,
          53,
          -219
        ],
        "s": [
          2,
          20,
          8
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          99,
          49,
          -219
        ],
        "s": [
          4,
          4,
          12
        ],
        "da": 0.79,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          144,
          70,
          94
        ],
        "s": [
          18,
          4,
          2
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          121,
          70,
          94
        ],
        "s": [
          12,
          6,
          2
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          105,
          70,
          94
        ],
        "s": [
          8,
          4,
          2
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          82,
          70,
          90
        ],
        "s": [
          8,
          4,
          10
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          157,
          70,
          68
        ],
        "s": [
          10,
          4,
          2
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          135,
          70,
          68
        ],
        "s": [
          22,
          2,
          2
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          112,
          70,
          68
        ],
        "s": [
          8,
          4,
          2
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          167,
          70,
          90
        ],
        "s": [
          6,
          4,
          10
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          80,
          70,
          -17
        ],
        "s": [
          4,
          4,
          10
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          80,
          70,
          12
        ],
        "s": [
          4,
          4,
          18
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          80,
          70,
          52
        ],
        "s": [
          4,
          4,
          18
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          98,
          70,
          38
        ],
        "s": [
          4,
          4,
          26
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          98,
          70,
          4
        ],
        "s": [
          4,
          4,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          50,
          40,
          -71
        ],
        "s": [
          2,
          24,
          6
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          49,
          36,
          -71
        ],
        "s": [
          4,
          4,
          12
        ],
        "da": 0.59
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -322,
          104,
          -31
        ],
        "s": [
          20,
          6,
          4
        ],
        "da": 1.48,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -295,
          104,
          -24
        ],
        "s": [
          20,
          6,
          18
        ],
        "da": 1.48,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -295,
          104,
          28
        ],
        "s": [
          20,
          6,
          10
        ],
        "da": 1.48,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -336,
          104,
          31
        ],
        "s": [
          26,
          8,
          4
        ],
        "da": 1.48,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -287,
          104,
          5
        ],
        "s": [
          4,
          4,
          20
        ],
        "da": 1.48,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -174,
          57,
          70
        ],
        "s": [
          2,
          24,
          6
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -175,
          53,
          70
        ],
        "s": [
          4,
          4,
          12
        ],
        "da": 0.79,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -115,
          88,
          70
        ],
        "s": [
          124,
          6,
          46
        ],
        "da": 1.1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -80,
          96,
          -13
        ],
        "s": [
          4,
          4,
          22
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -80,
          96,
          -43
        ],
        "s": [
          4,
          4,
          16
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -80,
          96,
          -71
        ],
        "s": [
          4,
          4,
          18
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -84,
          96,
          -97
        ],
        "s": [
          12,
          6,
          12
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -98,
          96,
          -73
        ],
        "s": [
          4,
          4,
          24
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -95,
          96,
          1
        ],
        "s": [
          10,
          4,
          24
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -98,
          96,
          -36
        ],
        "s": [
          4,
          6,
          14
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -161,
          94,
          -93
        ],
        "s": [
          14,
          4,
          8
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -116,
          94,
          -95
        ],
        "s": [
          14,
          6,
          4
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -139,
          94,
          -95
        ],
        "s": [
          14,
          4,
          4
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -153,
          94,
          -75
        ],
        "s": [
          14,
          4,
          4
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -127,
          94,
          -75
        ],
        "s": [
          12,
          6,
          4
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          240,
          60,
          205
        ],
        "s": [
          112,
          54,
          86
        ],
        "da": 0.88
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          295,
          67,
          172
        ],
        "s": [
          106,
          72,
          172
        ],
        "da": 0.88
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          294,
          135,
          172
        ],
        "s": [
          112,
          8,
          180
        ],
        "da": 0.95
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          236,
          114,
          203
        ],
        "s": [
          112,
          8,
          90
        ],
        "da": 0.95
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          242,
          100,
          120
        ],
        "s": [
          2,
          24,
          6
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          212,
          77,
          162
        ],
        "s": [
          12,
          4,
          6
        ],
        "da": 0.95,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          241,
          96,
          120
        ],
        "s": [
          6,
          4,
          12
        ],
        "da": 0.95,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          212,
          81,
          162
        ],
        "s": [
          8,
          24,
          2
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -318,
          90,
          -111
        ],
        "s": [
          72,
          6,
          86
        ],
        "da": 0.88
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -270,
          90,
          -232
        ],
        "s": [
          198,
          6,
          172
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -277,
          54,
          -75
        ],
        "s": [
          18,
          6,
          6
        ],
        "da": 1.1,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -255,
          54,
          -75
        ],
        "s": [
          12,
          4,
          6
        ],
        "da": 1.08,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -236,
          54,
          -78
        ],
        "s": [
          12,
          6,
          12
        ],
        "da": 1.01,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -232,
          54,
          -121
        ],
        "s": [
          4,
          6,
          22
        ],
        "da": 1.1,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -232,
          54,
          -98
        ],
        "s": [
          4,
          4,
          10
        ],
        "da": 1.08,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -232,
          54,
          -146
        ],
        "s": [
          4,
          4,
          8
        ],
        "da": 1.06,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -230,
          45,
          113
        ],
        "s": [
          2,
          24,
          8
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -229,
          41,
          113
        ],
        "s": [
          4,
          4,
          16
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -166,
          70,
          42
        ],
        "s": [
          4,
          6,
          16
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -166,
          70,
          15
        ],
        "s": [
          4,
          4,
          12
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -179,
          62,
          -18
        ],
        "s": [
          22,
          6,
          4
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -161,
          70,
          -31
        ],
        "s": [
          14,
          6,
          10
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -138,
          70,
          -22
        ],
        "s": [
          8,
          6,
          28
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -136,
          70,
          41
        ],
        "s": [
          4,
          4,
          18
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -136,
          70,
          13
        ],
        "s": [
          4,
          6,
          16
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -317,
          66,
          0
        ],
        "s": [
          10,
          24,
          68
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -317,
          62,
          0
        ],
        "s": [
          16,
          4,
          74
        ],
        "da": 1.06,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -237,
          84,
          84
        ],
        "s": [
          14,
          6,
          24
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -184,
          84,
          162
        ],
        "s": [
          20,
          6,
          24
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -213,
          84,
          153
        ],
        "s": [
          16,
          8,
          6
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -234,
          84,
          123
        ],
        "s": [
          8,
          4,
          20
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -178,
          84,
          194
        ],
        "s": [
          8,
          4,
          20
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -178,
          84,
          234
        ],
        "s": [
          8,
          6,
          20
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -269,
          84,
          75
        ],
        "s": [
          20,
          8,
          6
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -314,
          84,
          75
        ],
        "s": [
          36,
          4,
          6
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          234,
          70,
          82
        ],
        "s": [
          8,
          6,
          20
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          232,
          70,
          137
        ],
        "s": [
          4,
          4,
          20
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          176,
          70,
          231
        ],
        "s": [
          4,
          4,
          18
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          176,
          70,
          189
        ],
        "s": [
          4,
          4,
          14
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          181,
          70,
          153
        ],
        "s": [
          14,
          4,
          6
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          261,
          70,
          75
        ],
        "s": [
          14,
          4,
          6
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          302,
          70,
          74
        ],
        "s": [
          30,
          4,
          4
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          221,
          70,
          153
        ],
        "s": [
          10,
          4,
          6
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -326,
          0,
          121
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -295,
          0,
          79
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          269,
          0,
          205
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          210,
          0,
          228
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -333,
          0,
          -39
        ],
        "s": [
          12,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          202,
          0,
          -202
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -46,
          -11,
          384
        ],
        "s": [
          70,
          198,
          72
        ],
        "da": 1.57
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -22,
          187,
          352
        ],
        "s": [
          22,
          6,
          8
        ],
        "da": 1.57,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -46,
          118,
          346
        ],
        "s": [
          18,
          6,
          4
        ],
        "da": 1.01,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -73,
          187,
          356
        ],
        "s": [
          16,
          8,
          16
        ],
        "da": 1.57,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -77,
          187,
          390
        ],
        "s": [
          8,
          6,
          16
        ],
        "da": 1.57,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -15,
          187,
          388
        ],
        "s": [
          8,
          4,
          24
        ],
        "da": 1.57,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -46,
          124,
          348
        ],
        "s": [
          8,
          36,
          2
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -50,
          187,
          352
        ],
        "s": [
          16,
          4,
          8
        ],
        "da": 1.57,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -142,
          76,
          250
        ],
        "s": [
          32,
          6,
          4
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -88,
          76,
          250
        ],
        "s": [
          24,
          4,
          4
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -26,
          76,
          250
        ],
        "s": [
          20,
          8,
          4
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          142,
          76,
          250
        ],
        "s": [
          24,
          4,
          4
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          101,
          76,
          -252
        ],
        "s": [
          14,
          6,
          8
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          350,
          76,
          48
        ],
        "s": [
          4,
          4,
          20
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          350,
          76,
          -60
        ],
        "s": [
          4,
          4,
          12
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          350,
          76,
          -23
        ],
        "s": [
          4,
          2,
          22
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -350,
          76,
          -60
        ],
        "s": [
          4,
          4,
          12
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -350,
          76,
          37
        ],
        "s": [
          4,
          4,
          30
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          85,
          0,
          -292
        ],
        "s": [
          46,
          76,
          88
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          172,
          0,
          -314
        ],
        "s": [
          42,
          76,
          132
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          96,
          0,
          -384
        ],
        "s": [
          202,
          88,
          8
        ],
        "da": 1.52
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -64,
          0,
          -341
        ],
        "s": [
          164,
          88,
          92
        ],
        "da": 1.48
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          158,
          76,
          -252
        ],
        "s": [
          14,
          6,
          8
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          105,
          76,
          -277
        ],
        "s": [
          6,
          6,
          20
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          99,
          76,
          -330
        ],
        "s": [
          18,
          6,
          12
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          154,
          76,
          -284
        ],
        "s": [
          6,
          4,
          28
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          154,
          76,
          -334
        ],
        "s": [
          6,
          8,
          18
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          76,
          43,
          -380
        ],
        "s": [
          6,
          20,
          2
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          76,
          38,
          -380
        ],
        "s": [
          12,
          6,
          6
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          142,
          88,
          -382
        ],
        "s": [
          18,
          6,
          4
        ],
        "da": 1.52,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          186,
          88,
          -382
        ],
        "s": [
          22,
          4,
          4
        ],
        "da": 1.52,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          103,
          88,
          -382
        ],
        "s": [
          28,
          2,
          4
        ],
        "da": 1.52,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          16,
          88,
          -376
        ],
        "s": [
          4,
          6,
          16
        ],
        "da": 1.52,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -2,
          88,
          -307
        ],
        "s": [
          40,
          6,
          24
        ],
        "da": 1.52,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          16,
          88,
          -345
        ],
        "s": [
          4,
          4,
          24
        ],
        "da": 1.52,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -137,
          88,
          -307
        ],
        "s": [
          18,
          4,
          24
        ],
        "da": 1.52,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -49,
          88,
          -297
        ],
        "s": [
          12,
          6,
          4
        ],
        "da": 1.52,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -96,
          88,
          -297
        ],
        "s": [
          30,
          4,
          4
        ],
        "da": 1.52,
        "col": 1
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          114,
          0,
          -327
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          142,
          0,
          -320
        ],
        "s": [
          8,
          2,
          6
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          130,
          0,
          -95
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          49,
          88,
          -382
        ],
        "s": [
          36,
          4,
          4
        ],
        "da": 1.52,
        "col": 1
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          58,
          0,
          -291
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          65,
          76,
          -302
        ],
        "s": [
          6,
          4,
          28
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          65,
          76,
          -262
        ],
        "s": [
          6,
          6,
          20
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -160,
          0,
          -309
        ],
        "s": [
          28,
          76,
          10
        ],
        "da": 1.01
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -157,
          76,
          -306
        ],
        "s": [
          12,
          4,
          4
        ],
        "da": 1.01
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -2,
          0,
          -289
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -86,
          0,
          -256
        ],
        "s": [
          10,
          2,
          10
        ],
        "col": 1
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          -170,
          0,
          -300
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          24,
          0,
          -329
        ],
        "s": [
          10,
          2,
          10
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          21,
          79,
          -303
        ],
        "s": [
          8,
          4,
          4
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          21,
          79,
          -342
        ],
        "s": [
          8,
          4,
          4
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -174,
          46,
          -269
        ],
        "s": [
          2,
          20,
          8
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -172,
          43,
          -269
        ],
        "s": [
          6,
          4,
          14
        ],
        "da": 0.84,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          5,
          79,
          -292
        ],
        "s": [
          4,
          4,
          8
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -31,
          79,
          -292
        ],
        "s": [
          4,
          4,
          8
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -64,
          79,
          -292
        ],
        "s": [
          4,
          4,
          8
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -97,
          79,
          -292
        ],
        "s": [
          4,
          4,
          8
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -133,
          79,
          -292
        ],
        "s": [
          4,
          4,
          8
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -256,
          0,
          0
        ],
        "s": [
          60,
          62,
          40
        ],
        "da": 1.32
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -176,
          0,
          0
        ],
        "s": [
          16,
          62,
          40
        ],
        "da": 1.32
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -205,
          40,
          0
        ],
        "s": [
          42,
          22,
          40
        ],
        "da": 1.32
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -221,
          62,
          -18
        ],
        "s": [
          28,
          4,
          4
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -259,
          62,
          -18
        ],
        "s": [
          14,
          6,
          4
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -278,
          62,
          18
        ],
        "s": [
          14,
          6,
          4
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -244,
          62,
          18
        ],
        "s": [
          24,
          4,
          4
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -198,
          62,
          18
        ],
        "s": [
          24,
          6,
          4
        ],
        "da": 1.32,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -181,
          56,
          0
        ],
        "s": [
          4,
          4,
          50
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -211,
          56,
          0
        ],
        "s": [
          4,
          4,
          50
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -242,
          56,
          0
        ],
        "s": [
          4,
          4,
          50
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -275,
          56,
          0
        ],
        "s": [
          4,
          4,
          50
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -216,
          0,
          0
        ],
        "s": [
          20,
          40,
          2
        ],
        "da": 1.04
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -185,
          0,
          -6
        ],
        "s": [
          2,
          40,
          18
        ],
        "da": 1.01
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -188,
          0,
          -233
        ],
        "s": [
          20,
          40,
          2
        ],
        "da": 1.04
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -179,
          0,
          -205
        ],
        "s": [
          2,
          40,
          18
        ],
        "da": 1.04
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          172,
          0,
          -205
        ],
        "s": [
          2,
          40,
          18
        ],
        "da": 1.04
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          180,
          0,
          -233
        ],
        "s": [
          18,
          40,
          2
        ],
        "da": 1.04
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          287,
          0,
          -84
        ],
        "s": [
          2,
          40,
          18
        ],
        "da": 1.04
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          323,
          0,
          -76
        ],
        "s": [
          18,
          40,
          2
        ],
        "da": 1.04
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -287,
          0,
          -68
        ],
        "s": [
          2,
          40,
          18
        ],
        "da": 1.04
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -321,
          0,
          -77
        ],
        "s": [
          22,
          40,
          2
        ],
        "da": 1.04
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          287,
          0,
          66
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          338,
          70,
          74
        ],
        "s": [
          10,
          4,
          4
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          168,
          70,
          72
        ],
        "s": [
          4,
          4,
          10
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          80,
          70,
          75
        ],
        "s": [
          4,
          2,
          10
        ],
        "col": 1
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          30,
          0,
          -12
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -168,
          0,
          -265
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          89,
          42,
          -15
        ],
        "s": [
          22,
          28,
          44
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          98,
          70,
          -36
        ],
        "s": [
          4,
          4,
          26
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          80,
          70,
          -47
        ],
        "s": [
          4,
          6,
          16
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          89,
          0,
          -46
        ],
        "s": [
          22,
          70,
          18
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          82,
          0,
          -3
        ],
        "s": [
          2,
          42,
          22
        ],
        "da": 1.01
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          70,
          0,
          -36
        ],
        "s": [
          20,
          42,
          2
        ],
        "da": 1.01
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -15,
          77,
          194
        ],
        "s": [
          16,
          6,
          20
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -15,
          77,
          100
        ],
        "s": [
          16,
          6,
          20
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -131,
          77,
          188
        ],
        "s": [
          16,
          6,
          32
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -10,
          77,
          129
        ],
        "s": [
          6,
          4,
          12
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -10,
          77,
          156
        ],
        "s": [
          6,
          8,
          12
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -42,
          77,
          93
        ],
        "s": [
          12,
          4,
          6
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -39,
          77,
          201
        ],
        "s": [
          12,
          4,
          6
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -100,
          77,
          201
        ],
        "s": [
          26,
          4,
          6
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -65,
          77,
          201
        ],
        "s": [
          22,
          6,
          6
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -136,
          77,
          141
        ],
        "s": [
          6,
          4,
          16
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -136,
          77,
          98
        ],
        "s": [
          6,
          6,
          20
        ],
        "da": 1.37,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -19,
          66,
          147
        ],
        "s": [
          4,
          4,
          128
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -73,
          66,
          101
        ],
        "s": [
          146,
          4,
          4
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -73,
          66,
          132
        ],
        "s": [
          146,
          4,
          4
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -73,
          66,
          165
        ],
        "s": [
          146,
          4,
          4
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -73,
          66,
          196
        ],
        "s": [
          146,
          4,
          4
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -44,
          66,
          147
        ],
        "s": [
          4,
          4,
          128
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -71,
          66,
          147
        ],
        "s": [
          4,
          4,
          128
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -98,
          66,
          147
        ],
        "s": [
          4,
          4,
          128
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -126,
          66,
          147
        ],
        "s": [
          4,
          4,
          128
        ],
        "da": 0.86,
        "col": 1
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -263,
          0,
          -202
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          30,
          0,
          0
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          30,
          12,
          -7
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -1,
          0,
          174
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          231,
          0,
          -228
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          231,
          12,
          -228
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          56,
          0,
          -301
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          55,
          50,
          133
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          -30,
          0,
          -19
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          292,
          0,
          -147
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          -161,
          0,
          -101
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -11,
          0,
          63
        ],
        "s": [
          2,
          24,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -118,
          0,
          -106
        ],
        "s": [
          2,
          80,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -154,
          0,
          -106
        ],
        "s": [
          2,
          84,
          2
        ],
        "da": 0.95
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -136,
          36,
          -102
        ],
        "s": [
          34,
          2,
          10
        ],
        "da": 0.95
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -11,
          0,
          89
        ],
        "s": [
          2,
          24,
          2
        ],
        "da": 0.88
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          235,
          56,
          87
        ],
        "s": [
          26,
          2,
          44
        ],
        "da": 0.71
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -136,
          74,
          -102
        ],
        "s": [
          34,
          2,
          10
        ],
        "da": 0.95
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -170,
          79,
          -164
        ],
        "s": [
          8,
          4,
          4
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -1,
          0,
          -136
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          3,
          12,
          -136
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -95,
          0,
          -131
        ],
        "s": [
          2,
          48,
          2
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -95,
          0,
          -217
        ],
        "s": [
          2,
          48,
          2
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          31,
          0,
          -131
        ],
        "s": [
          2,
          48,
          2
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          53,
          0,
          131
        ],
        "s": [
          2,
          48,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          127,
          0,
          131
        ],
        "s": [
          2,
          48,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          127,
          0,
          187
        ],
        "s": [
          2,
          48,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          246,
          0,
          67
        ],
        "s": [
          2,
          74,
          2
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          224,
          0,
          67
        ],
        "s": [
          2,
          64,
          2
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          224,
          0,
          107
        ],
        "s": [
          2,
          68,
          2
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          235,
          28,
          87
        ],
        "s": [
          26,
          2,
          44
        ],
        "da": 0.57
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          223,
          0,
          74
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -71,
          82,
          -1
        ],
        "s": [
          14,
          4,
          4
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -170,
          79,
          -195
        ],
        "s": [
          8,
          4,
          4
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -170,
          79,
          -231
        ],
        "s": [
          8,
          4,
          4
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -170,
          79,
          -267
        ],
        "s": [
          8,
          4,
          4
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          156,
          98,
          -74
        ],
        "s": [
          4,
          4,
          64
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          156,
          98,
          -74
        ],
        "s": [
          58,
          4,
          4
        ],
        "da": 0.88,
        "col": 1
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          162,
          0,
          -163
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -9,
          7,
          75
        ],
        "s": [
          2,
          6,
          30
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -9,
          15,
          75
        ],
        "s": [
          2,
          6,
          32
        ],
        "da": 0.77
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -102,
          26,
          32
        ],
        "s": [
          64,
          2,
          38
        ],
        "da": 0.71
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -79,
          28,
          19
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -72,
          0,
          8
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -60,
          0,
          44
        ],
        "s": [
          6,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          -130,
          28,
          46
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -72,
          0,
          15
        ],
        "s": [
          2,
          30,
          2
        ],
        "da": 0.84
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -93,
          0,
          19
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -93,
          12,
          19
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -72,
          0,
          49
        ],
        "s": [
          2,
          34,
          2
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -75,
          0,
          212
        ],
        "s": [
          8,
          2,
          8
        ],
        "da": 1.04,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -223,
          0,
          -230
        ],
        "s": [
          8,
          2,
          4
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -133,
          0,
          15
        ],
        "s": [
          2,
          26,
          2
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -133,
          0,
          49
        ],
        "s": [
          2,
          30,
          2
        ],
        "da": 0.84
      },
      {
        "kind": "LADDER",
        "tex": "WALL",
        "p": [
          -134,
          0,
          7
        ],
        "s": [
          2,
          44,
          8
        ],
        "d": 0
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          118,
          0,
          61
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          142,
          0,
          -43
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          154,
          0,
          -43
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          149,
          12,
          -43
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          147,
          0,
          8
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          156,
          0,
          9
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          320,
          0,
          -43
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          177,
          53,
          79
        ],
        "s": [
          14,
          4,
          4
        ],
        "da": 0.88
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          147,
          12,
          8
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          174,
          0,
          -41
        ],
        "s": [
          4,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          173,
          26,
          -63
        ],
        "s": [
          26,
          2,
          44
        ],
        "da": 0.57
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          184,
          0,
          -43
        ],
        "s": [
          2,
          72,
          2
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          184,
          0,
          -83
        ],
        "s": [
          2,
          70,
          2
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          162,
          0,
          -43
        ],
        "s": [
          2,
          70,
          2
        ],
        "da": 0.84
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          173,
          64,
          -63
        ],
        "s": [
          26,
          2,
          44
        ],
        "da": 0.82
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          128,
          0,
          63
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          214,
          0,
          17
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          223,
          0,
          -78
        ],
        "s": [
          8,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -239,
          0,
          66
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          213,
          0,
          0
        ],
        "s": [
          4,
          2,
          8
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          224,
          100,
          -27
        ],
        "s": [
          14,
          4,
          18
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          220,
          100,
          -1
        ],
        "s": [
          6,
          6,
          16
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          225,
          100,
          26
        ],
        "s": [
          16,
          4,
          16
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          266,
          100,
          31
        ],
        "s": [
          22,
          4,
          6
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          308,
          100,
          31
        ],
        "s": [
          28,
          6,
          6
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          257,
          100,
          -33
        ],
        "s": [
          22,
          4,
          6
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          311,
          100,
          -33
        ],
        "s": [
          36,
          6,
          6
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          217,
          54,
          0
        ],
        "s": [
          2,
          24,
          6
        ],
        "da": 0.13,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          217,
          50,
          0
        ],
        "s": [
          6,
          4,
          12
        ],
        "da": 0.95,
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -292,
          0,
          -160
        ],
        "s": [
          8,
          2,
          10
        ],
        "col": 1
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          -281,
          0,
          24
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CRATE",
        "tex": "WALL",
        "p": [
          -224,
          0,
          -107
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          51,
          0,
          -92
        ],
        "s": [
          2,
          24,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          51,
          0,
          -104
        ],
        "s": [
          2,
          22,
          2
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          49,
          5,
          -98
        ],
        "s": [
          2,
          6,
          18
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          49,
          13,
          -98
        ],
        "s": [
          2,
          6,
          16
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -182,
          4,
          89
        ],
        "s": [
          16,
          6,
          2
        ],
        "da": 0.77
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -182,
          12,
          89
        ],
        "s": [
          16,
          4,
          2
        ],
        "da": 0.77
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -178,
          0,
          87
        ],
        "s": [
          2,
          20,
          2
        ],
        "da": 0.77
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -186,
          0,
          87
        ],
        "s": [
          2,
          18,
          2
        ],
        "da": 0.77
      },
      {
        "kind": "BARREL",
        "tex": "WALL",
        "p": [
          -179,
          0,
          82
        ],
        "s": [
          7,
          8,
          7
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          259,
          0,
          -198
        ],
        "s": [
          4,
          40,
          4
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          331,
          0,
          -169
        ],
        "s": [
          4,
          40,
          4
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          215,
          0,
          196
        ],
        "s": [
          4,
          42,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          249,
          0,
          234
        ],
        "s": [
          4,
          42,
          4
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -253,
          0,
          -198
        ],
        "s": [
          4,
          40,
          4
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          -287,
          0,
          -149
        ],
        "s": [
          4,
          40,
          4
        ],
        "da": 0.86
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -324,
          0,
          -105
        ],
        "s": [
          8,
          2,
          10
        ],
        "col": 1
      },
      {
        "kind": "VEHICLE",
        "tex": "WALL",
        "p": [
          68,
          0,
          65
        ],
        "s": [
          20,
          15,
          51
        ],
        "r": [
          0,
          1.57,
          0
        ],
        "col": 1
      },
      {
        "kind": "VEHICLE",
        "tex": "WALL",
        "p": [
          -250,
          0,
          -31
        ],
        "s": [
          51,
          15,
          20
        ],
        "r": [
          3.14,
          0,
          3.14
        ],
        "col": 1
      },
      {
        "kind": "VEHICLE",
        "tex": "WALL",
        "p": [
          161,
          0,
          -110
        ],
        "s": [
          51,
          15,
          20
        ],
        "r": [
          3.14,
          0,
          3.14
        ],
        "col": 1
      },
      {
        "kind": "VEHICLE",
        "tex": "WALL",
        "p": [
          -117,
          0,
          -285
        ],
        "s": [
          51,
          15,
          20
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          67,
          0,
          65
        ],
        "s": [
          16,
          8,
          48
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          161,
          0,
          -110
        ],
        "s": [
          48,
          8,
          18
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -117,
          0,
          -286
        ],
        "s": [
          48,
          8,
          18
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -250,
          0,
          -30
        ],
        "s": [
          48,
          8,
          18
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -256,
          7,
          -30
        ],
        "s": [
          24,
          8,
          16
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -112,
          7,
          -286
        ],
        "s": [
          24,
          8,
          16
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          156,
          7,
          -110
        ],
        "s": [
          24,
          8,
          16
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          67,
          7,
          60
        ],
        "s": [
          16,
          8,
          24
        ],
        "v": 1
      },
      {
        "kind": "VEHICLE",
        "tex": "WALL",
        "p": [
          0,
          0,
          -34
        ],
        "s": [
          51,
          15,
          20
        ],
        "r": [
          3.14,
          0,
          3.14
        ],
        "col": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          0,
          0,
          -33
        ],
        "s": [
          48,
          8,
          18
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          -6,
          7,
          -33
        ],
        "s": [
          24,
          8,
          16
        ],
        "v": 1
      },
      {
        "kind": "STACK",
        "tex": "WALL",
        "p": [
          -72,
          0,
          -33
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "WALL",
        "p": [
          45,
          0,
          136
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "WALL",
        "p": [
          225,
          0,
          -42
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "WALL",
        "p": [
          168,
          0,
          174
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "WALL",
        "p": [
          -168,
          0,
          -161
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "WALL",
        "p": [
          147,
          0,
          20
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "WALL",
        "p": [
          -292,
          0,
          -180
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "WALL",
        "p": [
          104,
          0,
          -211
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "STACK",
        "tex": "WALL",
        "p": [
          -35,
          0,
          210
        ],
        "s": [
          12,
          12,
          12
        ]
      },
      {
        "kind": "CUBE",
        "tex": "FLOOR",
        "p": [
          158,
          53,
          101
        ],
        "s": [
          4,
          4,
          12
        ],
        "da": 0.88
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          135,
          0,
          81
        ],
        "s": [
          70,
          82,
          28
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          357,
          0,
          45
        ],
        "s": [
          18,
          110,
          108
        ],
        "v": 1
      },
      {
        "kind": "CUBE",
        "tex": "WALL",
        "p": [
          154,
          0,
          256
        ],
        "s": [
          148,
          114,
          16
        ],
        "v": 1
      }
    ]
  }
];
