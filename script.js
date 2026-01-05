(function(){
    var script = {
 "start": "this.playAudioList([this.audio_B35BB51B_8F6C_7DB0_41CC_552DA43121B8]); this.init(); this.syncPlaylists([this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist,this.mainPlayList]); if(!this.get('fullscreenAvailable')) { [this.IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0].forEach(function(component) { component.set('visible', false); }) }",
 "vrPolyfillScale": 0.5,
 "minHeight": 20,
 "height": "100%",
 "id": "rootPlayer",
 "children": [
  "this.MainViewer",
  "this.Container_22BB12F4_3075_D173_4184_EC3BC4955417",
  "this.Container_4041C033_7558_FB6E_41CE_BFE427F3AF92",
  "this.Container_062AB830_1140_E215_41AF_6C9D65345420",
  "this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15",
  "this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7",
  "this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E",
  "this.Container_1E18823C_57F1_802D_41C1_C325A6BB2CA9",
  "this.IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0"
 ],
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 20,
 "overflow": "visible",
 "desktopMipmappingEnabled": false,
 "shadow": false,
 "backgroundPreloadEnabled": true,
 "propagateClick": true,
 "downloadEnabled": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "definitions": [{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 123.74,
  "pitch": 0
 },
 "id": "camera_D388C532_90A5_9DF1_41E1_C81578E64A93",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Lobby 1st Floor",
 "id": "panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7",
 "hfovMin": "367%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681",
   "backwardYaw": -133.46,
   "yaw": 40.75,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B",
   "backwardYaw": 27.02,
   "yaw": -81.93,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016",
   "backwardYaw": 50.37,
   "yaw": -34.27,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_ADA2E9BE_8FAC_74F1_41E1_E43FD2423224",
  "this.overlay_ADA4BC39_8FAC_73F0_41B6_7E90BA756C20",
  "this.overlay_ACFD9031_8FA4_93F3_41CD_FA2E62A3AA6D",
  "this.overlay_AC5F3B85_8FA4_B490_41D4_280E8E22AF32"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -11.49,
  "pitch": 0.33
 },
 "id": "panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Classroom 1st Floor",
 "id": "panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109",
 "hfovMin": "398%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE"
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_A8AFCA36_8FDC_97F0_41A1_6F2E7D89B289"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 8.02,
  "pitch": -1.08
 },
 "id": "panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 105.72,
  "pitch": 0.92
 },
 "id": "panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Court Room",
 "id": "panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E",
 "hfovMin": "400%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE"
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_A8EB3AD6_8FDC_94B0_41DD_D28B73BCE1CE"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -120.91,
  "pitch": 0
 },
 "id": "camera_D37B3517_90A5_9DB0_41B3_5C87D7954D74",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -122.54,
  "pitch": -5.06
 },
 "id": "panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -129.63,
  "pitch": 0
 },
 "id": "camera_D48EF648_90A5_9F90_41E0_74C09E4C05D2",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Aerial View",
 "id": "panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88",
 "hfovMin": "400%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/b/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/f/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/u/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/d/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/l/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/r/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A"
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_9D6A4654_8F7D_BFB1_41E1_3BCBB2E9CA2E",
  "this.overlay_9C7279BE_8F7B_F4F0_41E1_B84188831A14"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 177.59,
  "pitch": 0
 },
 "id": "camera_D3DC059E_90A5_9CB1_41A4_CAA0E3D3C137",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -30.62,
  "pitch": 0
 },
 "id": "camera_D3C52583_90A5_9C97_41D6_8757FCE24A24",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 145.73,
  "pitch": 0
 },
 "id": "camera_D431E5FC_90A5_9C71_41D3_E46336B6919F",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -139.25,
  "pitch": 0
 },
 "id": "camera_D3809524_90A5_9D90_41E0_ABA080079883",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 167.84,
  "pitch": -3.08
 },
 "id": "panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 46.54,
  "pitch": 0
 },
 "id": "camera_D46CA62F_90A5_9FEF_41CC_480C618A8320",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -171.85,
  "pitch": 0
 },
 "id": "camera_D3B95576_90A5_9C71_41BA_45F968E3594C",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "walkway_11",
 "id": "panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF",
 "hfovMin": "400%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43",
   "backwardYaw": -99.86,
   "yaw": -91.42,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36",
   "backwardYaw": -2.41,
   "yaw": -14.12,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339"
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_AFD0BBE7_8FA4_9490_41C8_8B71EB3E89EA",
  "this.overlay_9007F4EC_8FA4_9C90_41D3_57724053306E",
  "this.overlay_AF31BF2F_8FA4_8DEF_41BB_6B8D67F4C0E3",
  "this.overlay_AF15731C_8FAC_B5B0_41D8_1176A51BA5C0"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -28.71,
  "pitch": -1.79
 },
 "id": "panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 83.36,
  "pitch": 0
 },
 "id": "camera_D4A8F65F_90A5_9FB0_41DA_7D939C1A81CB",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "walkway_8",
 "id": "panorama_845CA158_8F6C_95B0_41CA_19BDF341B339",
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "pitch": 0,
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_92D47645_8FAF_FF90_41B8_9452C2C85B06",
  "this.overlay_924224F3_8FAC_9C77_41DE_E7B6004BA6C9",
  "this.overlay_93666590_8FAD_FCB1_41E0_5AE16C9DD4F9"
 ],
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43",
   "backwardYaw": 108.84,
   "yaw": -109.82,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1",
   "backwardYaw": 160.76,
   "yaw": 3.32,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC",
   "backwardYaw": -41.4,
   "yaw": 149.38,
   "distance": 1
  }
 ],
 "hfov": 360
},
{
 "opacity": 0.4,
 "fontFamily": "Arial",
 "selectedBackgroundColor": "#202020",
 "children": [
  {
   "class": "MenuItem",
   "label": "Aerial View",
   "click": "this.mainPlayList.set('selectedIndex', 0)"
  },
  {
   "class": "MenuItem",
   "label": "Main Entry ",
   "click": "this.mainPlayList.set('selectedIndex', 1)"
  },
  {
   "class": "MenuItem",
   "label": "Lobby",
   "click": "this.mainPlayList.set('selectedIndex', 2)"
  },
  {
   "class": "MenuItem",
   "label": "Waiting Area",
   "click": "this.mainPlayList.set('selectedIndex', 3)"
  },
  {
   "class": "MenuItem",
   "label": "Admin Office",
   "click": "this.mainPlayList.set('selectedIndex', 4)"
  },
  {
   "class": "MenuItem",
   "label": "Hallway outside Dean Office",
   "click": "this.mainPlayList.set('selectedIndex', 5)"
  },
  {
   "class": "MenuItem",
   "label": "Centre Lobby",
   "click": "this.mainPlayList.set('selectedIndex', 6)"
  },
  {
   "class": "MenuItem",
   "label": "Auditorium",
   "click": "this.mainPlayList.set('selectedIndex', 7)"
  },
  {
   "class": "MenuItem",
   "label": "Entertainment Zone",
   "click": "this.mainPlayList.set('selectedIndex', 8)"
  },
  {
   "class": "MenuItem",
   "label": "Execuitive Office",
   "click": "this.mainPlayList.set('selectedIndex', 9)"
  },
  {
   "class": "MenuItem",
   "label": "walkway_8",
   "click": "this.mainPlayList.set('selectedIndex', 10)"
  },
  {
   "class": "MenuItem",
   "label": "Hallway Ouside Lecture Hall",
   "click": "this.mainPlayList.set('selectedIndex', 11)"
  },
  {
   "class": "MenuItem",
   "label": "Lecture Hall",
   "click": "this.mainPlayList.set('selectedIndex', 12)"
  },
  {
   "class": "MenuItem",
   "label": "walkway_11",
   "click": "this.mainPlayList.set('selectedIndex', 13)"
  },
  {
   "class": "MenuItem",
   "label": "Student Centre",
   "click": "this.mainPlayList.set('selectedIndex', 14)"
  },
  {
   "class": "MenuItem",
   "label": "Classroom GF",
   "click": "this.mainPlayList.set('selectedIndex', 15)"
  },
  {
   "class": "MenuItem",
   "label": "Lobby 1st Floor",
   "click": "this.mainPlayList.set('selectedIndex', 16)"
  },
  {
   "class": "MenuItem",
   "label": "Library (2)",
   "click": "this.mainPlayList.set('selectedIndex', 17)"
  },
  {
   "class": "MenuItem",
   "label": "Library",
   "click": "this.mainPlayList.set('selectedIndex', 18)"
  },
  {
   "class": "MenuItem",
   "label": "Law Firm",
   "click": "this.mainPlayList.set('selectedIndex', 19)"
  },
  {
   "class": "MenuItem",
   "label": "walkway_5",
   "click": "this.mainPlayList.set('selectedIndex', 20)"
  },
  {
   "class": "MenuItem",
   "label": "Court Room",
   "click": "this.mainPlayList.set('selectedIndex', 21)"
  },
  {
   "class": "MenuItem",
   "label": "Classroom 1st Floor",
   "click": "this.mainPlayList.set('selectedIndex', 22)"
  }
 ],
 "label": "Media",
 "rollOverFontColor": "#FFFFFF",
 "selectedFontColor": "#FFFFFF",
 "class": "Menu",
 "rollOverOpacity": 0.8,
 "rollOverBackgroundColor": "#000000",
 "fontColor": "#FFFFFF",
 "id": "Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "backgroundColor": "#404040"
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -71.16,
  "pitch": 0
 },
 "id": "camera_D40015C6_90A5_9C90_41CD_2EA1D2EAC5A3",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 138.6,
  "pitch": 0
 },
 "id": "camera_D41865E0_90A5_9C91_414C_B7A040A75BC0",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Student Centre",
 "id": "panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36",
 "hfovMin": "384%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF",
   "backwardYaw": -14.12,
   "yaw": -2.41,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_AED100D3_8FAD_B4B0_41D2_B835B6B9E58D"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "displayMovements": [
  {
   "class": "TargetRotationalCameraDisplayMovement",
   "easing": "linear",
   "duration": 1000
  },
  {
   "class": "TargetRotationalCameraDisplayMovement",
   "easing": "cubic_in_out",
   "duration": 3000,
   "targetPitch": -8.02,
   "targetStereographicFactor": 0
  }
 ],
 "displayOriginPosition": {
  "class": "RotationalCameraDisplayPosition",
  "yaw": -4.44,
  "stereographicFactor": 1,
  "pitch": -90,
  "hfov": 165
 },
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -4.44,
  "pitch": -8.02
 },
 "id": "panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 88.58,
  "pitch": 0
 },
 "id": "camera_D391353F_90A5_9DEF_41BF_AB48CC7A6447",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "walkway_5",
 "id": "panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE",
 "hfovMin": "306%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109"
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_A89FA0AD_8FDC_9490_41CA_20750E4A39CB",
  "this.overlay_A91F1AA7_8FDF_9490_41D1_577CAA7CD234",
  "this.overlay_A792FC69_8FDC_F390_41E1_5E612B647C65"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "thumbnailUrl": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Hallway outside Dean Office",
 "id": "panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016",
 "hfovMin": "335%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7",
   "backwardYaw": -34.27,
   "yaw": 50.37,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC",
   "backwardYaw": 122.27,
   "yaw": 8.15,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_973BBA92_8F5F_B4B1_41D5_E195B9638063",
  "this.overlay_9881E746_8F5C_BD90_41CC_D6CA23B6D346",
  "this.overlay_972FB1C7_8F5D_949F_41BD_D71E5CB9AC84",
  "this.overlay_9718741D_8FA4_B3B3_41C7_D6595809AD46"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -176.68,
  "pitch": 0
 },
 "id": "camera_D3A4D55A_90A5_9DB1_4197_439B1650BED7",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -152.98,
  "pitch": 0
 },
 "id": "camera_D47CF63C_90A5_9FF0_4172_7A99050A0A4E",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "class": "PlayList",
 "items": [
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
   "media": "this.panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "media": "this.panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "media": "this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "media": "this.panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "media": "this.panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "media": "this.panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "media": "this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "media": "this.panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
   "media": "this.panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
   "media": "this.panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
   "media": "this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
   "media": "this.panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)",
   "media": "this.panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)",
   "media": "this.panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)",
   "media": "this.panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 16)",
   "media": "this.panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 16, 17)",
   "media": "this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 17, 18)",
   "media": "this.panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 18, 19)",
   "media": "this.panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 19, 20)",
   "media": "this.panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 20, 21)",
   "media": "this.panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 21, 22)",
   "media": "this.panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 22, 0)",
   "media": "this.panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109",
   "end": "this.trigger('tourEnded')",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_camera"
  }
 ],
 "id": "mainPlayList"
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -33.59,
  "pitch": -0.56
 },
 "id": "panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Main Entry ",
 "id": "panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A",
 "hfovMin": "120%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/b/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/f/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/u/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/d/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/l/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/r/0/{row}_{column}.jpg",
      "colCount": 6,
      "rowCount": 6,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 3072,
      "height": 3072
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88"
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_9C49D790_8F64_7CB0_41C3_A6D240E48020",
  "this.overlay_9BA4B708_8F6F_BD90_41DC_C2983477E1E6"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -26.53,
  "pitch": 0
 },
 "id": "camera_D3F465B8_90A5_9CF1_41B3_35387FC5AD30",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -0.85,
  "pitch": -6.53
 },
 "id": "panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -19.24,
  "pitch": 0
 },
 "id": "camera_D40F25D4_90A5_9CB0_41D0_3ECAB7C27314",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 92.29,
  "pitch": 1.82
 },
 "id": "panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Library",
 "id": "panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6",
 "hfovMin": "373%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681",
   "backwardYaw": 103.53,
   "yaw": -56.26,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_AA04FC09_8FDC_9393_41D0_62AAB7CCA983"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 165.88,
  "pitch": 0
 },
 "id": "camera_D42795EE_90A5_9C91_41CC_D95215C78D18",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Law Firm",
 "id": "panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B",
 "hfovMin": "355%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7",
   "backwardYaw": -81.93,
   "yaw": 27.02,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_AA9C5EBC_8FDD_8CF0_41E0_5F7DC46F058C"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "thumbnailUrl": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Entertainment Zone",
 "id": "panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24",
 "hfovMin": "400%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC",
   "backwardYaw": -96.64,
   "yaw": 171.89,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_9469AA58_8FAC_F7B1_41AB_26495518AB80"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "thumbnailUrl": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Hallway Ouside Lecture Hall",
 "id": "panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43",
 "hfovMin": "386%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF",
   "backwardYaw": -91.42,
   "yaw": -99.86,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339",
   "backwardYaw": -109.82,
   "yaw": 108.84,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_92DBAFD2_8FA4_8CB0_41B7_DCF621460E46",
  "this.overlay_92510CBD_8FA4_8CF0_41D7_B17CB954F6C9",
  "this.overlay_908DA869_8FA5_9393_41B4_127B6DD3EB02",
  "this.overlay_924430D0_8FA4_94B0_4189_87793C555ACC"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "thumbnailUrl": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Admin Office",
 "id": "panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5",
 "hfovMin": "367%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D",
   "backwardYaw": 59.09,
   "yaw": -109.1,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_9969453F_8F64_FDF0_41D8_8CD693DC6161"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "thumbnailUrl": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Lecture Hall",
 "id": "panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07",
 "hfovMin": "400%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43"
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_900DA9BA_8FA4_74F1_41D8_B0F7BA1DCADF"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 165.64,
  "pitch": -7.46
 },
 "id": "panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Centre Lobby",
 "id": "panorama_845FD007_8F6F_939E_417A_C81B44CEEECC",
 "hfovMin": "355%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24",
   "backwardYaw": 171.89,
   "yaw": -96.64,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016",
   "backwardYaw": 8.15,
   "yaw": 122.27,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339",
   "backwardYaw": 149.38,
   "yaw": -41.4,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_966F5C68_8FA4_9390_41DC_C2BB9FC59AFC",
  "this.overlay_965EE9AA_8FA4_7491_4196_4EEC625405E8",
  "this.overlay_95EC9A27_8FA4_B79F_41E0_D6D4CDB4640B",
  "this.overlay_9494F4AD_8FA4_9C93_41E0_490C678FC6FD",
  "this.overlay_9444F95A_8FA4_95B1_41D7_B15887669FF6",
  "this.overlay_B8F52B16_8FBC_95B0_41D1_AFEF4B795E7F"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 114.33,
  "pitch": -4.82
 },
 "id": "panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 42.1,
  "pitch": -0.63
 },
 "id": "panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "audio": {
  "mp3Url": "media/audio_B35BB51B_8F6C_7DB0_41CC_552DA43121B8.mp3",
  "class": "AudioResource",
  "oggUrl": "media/audio_B35BB51B_8F6C_7DB0_41CC_552DA43121B8.ogg"
 },
 "data": {
  "label": "Sonder(chosic.com)"
 },
 "class": "MediaAudio",
 "id": "audio_B35BB51B_8F6C_7DB0_41CC_552DA43121B8",
 "autoplay": true
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -76.47,
  "pitch": 0
 },
 "id": "camera_D3EB15AB_90A5_9C90_41C5_A5328EA16DC6",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -64.86,
  "pitch": -10.81
 },
 "id": "panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 70.18,
  "pitch": 0
 },
 "id": "camera_D399454D_90A5_9D93_41E1_CE82B7E36120",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Auditorium",
 "id": "panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64",
 "hfovMin": "373%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC"
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_9406EB9B_8FAB_F4B7_41CA_BD72CB1BE151"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 26.2,
  "pitch": 0
 },
 "id": "camera_D4523616_90A5_9FB1_41C9_36109B4A5761",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Library (2)",
 "id": "panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681",
 "hfovMin": "374%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7",
   "backwardYaw": 40.75,
   "yaw": -133.46,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6",
   "backwardYaw": -56.26,
   "yaw": 103.53,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_AB87B361_8FA5_B593_41DC_9A42D6D333D9",
  "this.overlay_ABFE1A37_8FDB_97F0_41D3_D5E144368314"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 62.68,
  "pitch": -6.03
 },
 "id": "panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Waiting Area",
 "id": "panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639",
 "hfovMin": "360%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D",
   "backwardYaw": 153.47,
   "yaw": -153.8,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_9AA036B1_8F6C_9CF3_41C7_B6F19EA201AF"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "thumbnailUrl": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Execuitive Office",
 "id": "panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1",
 "hfovMin": "384%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339",
   "backwardYaw": 3.32,
   "yaw": 160.76,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_93531C9E_8FAC_8CB0_41D8_6F2F6C5B1999"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "thumbnailUrl": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Lobby",
 "id": "panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D",
 "hfovMin": "314%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639",
   "backwardYaw": -153.8,
   "yaw": 153.47,
   "distance": 1
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5",
   "backwardYaw": -109.1,
   "yaw": 59.09,
   "distance": 1
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_9BAED96E_8F67_9590_41D9_59B4F3B95628",
  "this.overlay_9B3D2F83_8F65_8C90_41E0_B7C80066D6F3",
  "this.overlay_994508E4_8F65_F490_41CD_AF2E025DD54E",
  "this.overlay_996D731A_8F64_95B0_41B1_48DB711EE454"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 69.37,
  "pitch": -1.11
 },
 "id": "panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 98.07,
  "pitch": 0
 },
 "id": "camera_D4991653_90A5_9FB7_41D7_68B76DFB71B4",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -57.73,
  "pitch": 0
 },
 "id": "camera_D443D609_90A5_9F93_41BA_6680902C115E",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -22.5,
  "pitch": 2.78
 },
 "id": "panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "thumbnailUrl": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_t.jpg",
 "partial": false,
 "class": "Panorama",
 "label": "Classroom GF",
 "id": "panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83",
 "hfovMin": "353%",
 "frames": [
  {
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_t.jpg",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "rowCount": 8,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "rowCount": 4,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "cardboardMenu": "this.Menu_D355C4F9_90A5_9C70_41D4_5AFEF5BAC5F0",
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF"
  }
 ],
 "hfovMax": 130,
 "vfov": 180,
 "overlays": [
  "this.overlay_AD19FD69_8FAC_8D93_41D6_4167374F851D"
 ],
 "pitch": 0,
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -150.78,
  "pitch": -2.33
 },
 "id": "panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 70.9,
  "pitch": 0
 },
 "id": "camera_D4629623_90A5_9F90_41C5_1EADB9108D0F",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 80.14,
  "pitch": 0
 },
 "id": "camera_D3D04591_90A5_9CB0_41DC_FFB151915068",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "mouseControlMode": "drag_rotation",
 "viewerArea": "this.MainViewer",
 "gyroscopeVerticalDraggingEnabled": true,
 "class": "PanoramaPlayer",
 "displayPlaybackBar": true,
 "id": "MainViewerPanoramaPlayer",
 "touchControlMode": "drag_rotation"
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 90.55,
  "pitch": -6.18
 },
 "id": "panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_camera",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -8.11,
  "pitch": 0
 },
 "id": "camera_D3B39567_90A5_9D9F_41D7_00186C035033",
 "initialSequence": {
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_in",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "linear",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "easing": "cubic_out",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "class": "PlayList",
 "items": [
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 0, 1)",
   "media": "this.panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 1, 2)",
   "media": "this.panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 2, 3)",
   "media": "this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 3, 4)",
   "media": "this.panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 4, 5)",
   "media": "this.panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 5, 6)",
   "media": "this.panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 6, 7)",
   "media": "this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 7, 8)",
   "media": "this.panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 8, 9)",
   "media": "this.panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 9, 10)",
   "media": "this.panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 10, 11)",
   "media": "this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 11, 12)",
   "media": "this.panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 12, 13)",
   "media": "this.panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 13, 14)",
   "media": "this.panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 14, 15)",
   "media": "this.panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 15, 16)",
   "media": "this.panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 16, 17)",
   "media": "this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 17, 18)",
   "media": "this.panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 18, 19)",
   "media": "this.panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 19, 20)",
   "media": "this.panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 20, 21)",
   "media": "this.panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 21, 22)",
   "media": "this.panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_camera"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 22, 0)",
   "media": "this.panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_camera"
  }
 ],
 "id": "ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist"
},
{
 "toolTipPaddingTop": 7,
 "toolTipBorderSize": 1,
 "id": "MainViewer",
 "toolTipPaddingRight": 10,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "left": 0,
 "paddingBottom": 0,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 100,
 "toolTipPaddingLeft": 10,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "toolTipDisplayTime": 600,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "toolTipBorderRadius": 3,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#0066FF",
 "paddingRight": 0,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 5,
 "toolTipShadowSpread": 0,
 "borderSize": 0,
 "progressBorderColor": "#FFFFFF",
 "toolTipBorderColor": "#767676",
 "playbackBarHeadOpacity": 1,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "class": "ViewerArea",
 "displayTooltipInTouchScreens": true,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "height": "100%",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "toolTipOpacity": 0.5,
 "toolTipFontSize": 13,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "toolTipTextShadowColor": "#000000",
 "playbackBarRight": 0,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowBlurRadius": 3,
 "progressBarBorderSize": 0,
 "playbackBarProgressBorderSize": 0,
 "toolTipPaddingBottom": 7,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowColor": "#333333",
 "transitionDuration": 500,
 "paddingTop": 0,
 "playbackBarBorderRadius": 0,
 "paddingLeft": 0,
 "minHeight": 50,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipShadowOpacity": 0,
 "toolTipFontStyle": "normal",
 "progressLeft": 0,
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "playbackBarBorderSize": 0,
 "shadow": false,
 "toolTipTextShadowOpacity": 0,
 "transitionMode": "blending",
 "toolTipFontFamily": "Georgia",
 "propagateClick": true,
 "playbackBarBackgroundOpacity": 1,
 "top": 0,
 "playbackBarHeadShadowColor": "#000000",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadowHorizontalLength": 0,
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarHeadShadow": true,
 "progressBottom": 0,
 "toolTipBackgroundColor": "#000000",
 "toolTipFontColor": "#FFFFFF",
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "data": {
  "name": "Main Viewer"
 }
},
{
 "minHeight": 1,
 "id": "Container_22BB12F4_3075_D173_4184_EC3BC4955417",
 "left": 70,
 "backgroundOpacity": 0,
 "width": 550,
 "scrollBarWidth": 10,
 "children": [
  "this.Container_22BBC2F4_3075_D173_41B4_71F7A3560C34",
  "this.Container_22BBD2F4_3075_D173_41B4_8504C593E6BF"
 ],
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "visible",
 "shadow": false,
 "propagateClick": true,
 "top": 34,
 "verticalAlign": "top",
 "paddingRight": 0,
 "borderSize": 0,
 "height": 140,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "data": {
  "name": "--STICKER"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_4041C033_7558_FB6E_41CE_BFE427F3AF92",
 "backgroundOpacity": 0,
 "width": 330,
 "scrollBarWidth": 10,
 "left": "0%",
 "children": [
  "this.Container_21627DB7_302D_53FD_41B2_58A68D7DB3D4",
  "this.Container_2FBFE191_3AA1_A2D1_4144_E7F6523C83CD"
 ],
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "height": "100%",
 "contentOpaque": false,
 "data": {
  "name": "--- LEFT PANEL 4 (Community)"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_062AB830_1140_E215_41AF_6C9D65345420",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "children": [
  "this.Container_062A782F_1140_E20B_41AF_B3E5DE341773",
  "this.Container_062A9830_1140_E215_41A7_5F2BBE5C20E4"
 ],
 "scrollBarWidth": 10,
 "right": "0%",
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "bottom": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, false, 0, null, null, false)",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "--INFO photo"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "children": [
  "this.Container_39A197B1_0C06_62AF_419A_D15E4DDD2528"
 ],
 "scrollBarWidth": 10,
 "right": "0%",
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "bottom": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, false, 0, null, null, false)",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "--PANORAMA LIST"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "children": [
  "this.Container_221C1648_0C06_E5FD_4180_8A2E8B66315E",
  "this.Container_221B3648_0C06_E5FD_4199_FCE031AE003B"
 ],
 "scrollBarWidth": 10,
 "right": "0%",
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "bottom": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "click": "this.setComponentVisibility(this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7, false, 0, null, null, false)",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "--LOCATION"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "children": [
  "this.Container_2A193C4C_0D3B_DFF0_4161_A2CD128EF536"
 ],
 "scrollBarWidth": 10,
 "right": "0%",
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "bottom": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "click": "this.setComponentVisibility(this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E, false, 0, null, null, false)",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "--PHOTOALBUM"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_1E18823C_57F1_802D_41C1_C325A6BB2CA9",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "children": [
  "this.Container_1E19923C_57F1_802D_41C4_18DBE75E48C1",
  "this.Container_1E18A23C_57F1_802D_41B9_D08FA26C7F4C"
 ],
 "scrollBarWidth": 10,
 "right": "0%",
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "bottom": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "scrollBarColor": "#04A3E1",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "click": "this.setComponentVisibility(this.Container_1E18823C_57F1_802D_41C1_C325A6BB2CA9, false, 0, null, null, false)",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "--REALTOR"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0",
 "backgroundOpacity": 0,
 "width": 58,
 "right": "1.61%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "transparencyActive": true,
 "shadow": false,
 "propagateClick": true,
 "iconURL": "skin/IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0.png",
 "top": "2.43%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "borderSize": 0,
 "mode": "toggle",
 "height": 58,
 "class": "IconButton",
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0_pressed.png",
 "maxHeight": 58,
 "data": {
  "name": "IconButton FULLSCREEN"
 },
 "paddingTop": 0,
 "maxWidth": 58,
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016, this.camera_D48EF648_90A5_9F90_41E0_74C09E4C05D2); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -34.27,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.03,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_1_HS_0_0.png",
      "width": 489,
      "height": 666
     }
    ]
   },
   "pitch": -18.74
  }
 ],
 "id": "overlay_ADA2E9BE_8FAC_74F1_41E1_E43FD2423224",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -34.27,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 21
     }
    ]
   },
   "pitch": -18.74,
   "hfov": 14.03
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B, this.camera_D47CF63C_90A5_9FF0_4172_7A99050A0A4E); this.mainPlayList.set('selectedIndex', 19)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -81.93,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 13.49,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_1_HS_1_0.png",
      "width": 446,
      "height": 438
     }
    ]
   },
   "pitch": -2.83
  }
 ],
 "id": "overlay_ADA4BC39_8FAC_73F0_41B6_7E90BA756C20",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -81.93,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_1_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -2.83,
   "hfov": 13.49
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 20)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3CF530_8FA4_7DF1_41D8_749DBA948DDA",
   "pitch": -14.23,
   "yaw": 71.3,
   "hfov": 15.79,
   "distance": 50
  }
 ],
 "id": "overlay_ACFD9031_8FA4_93F3_41CD_FA2E62A3AA6D",
 "data": {
  "label": "Circle Arrow 02 Right-Up"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 71.3,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_1_HS_2_0_0_map.gif",
      "width": 26,
      "height": 16
     }
    ]
   },
   "pitch": -14.23,
   "hfov": 15.79
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681, this.camera_D46CA62F_90A5_9FEF_41CC_480C618A8320); this.mainPlayList.set('selectedIndex', 17)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3D8531_8FA4_7DF3_41B5_CFF56EDEDD06",
   "pitch": -14.23,
   "yaw": 40.75,
   "hfov": 16.18,
   "distance": 100
  }
 ],
 "id": "overlay_AC5F3B85_8FA4_B490_41D4_280E8E22AF32",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 40.75,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_1_HS_3_0_0_map.gif",
      "width": 26,
      "height": 16
     }
    ]
   },
   "pitch": -14.23,
   "hfov": 16.18
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 20)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 15.35,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.72,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_1_HS_0_0.png",
      "width": 387,
      "height": 332
     }
    ]
   },
   "pitch": -0.06
  }
 ],
 "id": "overlay_A8AFCA36_8FDC_97F0_41A1_6F2E7D89B289",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 15.35,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845D7598_8F6C_9CB1_41DD_AE33F07C0109_1_HS_0_0_0_map.gif",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": -0.06,
   "hfov": 11.72
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 20)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -110.73,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.64,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_1_HS_0_0.png",
      "width": 385,
      "height": 327
     }
    ]
   },
   "pitch": -4.18
  }
 ],
 "id": "overlay_A8EB3AD6_8FDC_94B0_41DD_D28B73BCE1CE",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -110.73,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845D3ED5_8F6D_8CB3_41DC_2014F06DD08E_1_HS_0_0_0_map.gif",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": -4.18,
   "hfov": 11.64
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 4.12,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.04,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_1_HS_0_0.png",
      "width": 96,
      "height": 99
     }
    ]
   },
   "pitch": -16.72
  }
 ],
 "id": "overlay_9D6A4654_8F7D_BFB1_41E1_3BCBB2E9CA2E",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 4.12,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -16.72,
   "hfov": 4.04
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 1)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA38A51E_8FA4_7DB1_41BA_0A0C6C3897DC",
   "pitch": -19.64,
   "yaw": 32.28,
   "hfov": 11.07,
   "distance": 100
  }
 ],
 "id": "overlay_9C7279BE_8F7B_F4F0_41E1_B84188831A14",
 "data": {
  "label": "Circle Point 02a"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 32.28,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_1_HS_1_0_0_map.gif",
      "width": 20,
      "height": 16
     }
    ]
   },
   "pitch": -19.64,
   "hfov": 11.07
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36, this.camera_D3DC059E_90A5_9CB1_41A4_CAA0E3D3C137); this.mainPlayList.set('selectedIndex', 14)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -14.12,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 24.72,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_1_HS_0_0.png",
      "width": 821,
      "height": 721
     }
    ]
   },
   "pitch": -5.75
  }
 ],
 "id": "overlay_AFD0BBE7_8FA4_9490_41C8_8B71EB3E89EA",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -14.12,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_1_HS_0_0_0_map.gif",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": -5.75,
   "hfov": 24.72
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 15)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 80.18,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 19.86,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_1_HS_1_0.png",
      "width": 658,
      "height": 630
     }
    ]
   },
   "pitch": -3.69
  }
 ],
 "id": "overlay_9007F4EC_8FA4_9C90_41D3_57724053306E",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 80.18,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_1_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -3.69,
   "hfov": 19.86
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43, this.camera_D3D04591_90A5_9CB0_41DC_FFB151915068); this.mainPlayList.set('selectedIndex', 11)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3C552D_8FA4_7D90_41C7_545C1ADFCFC8",
   "pitch": -25.55,
   "yaw": -91.42,
   "hfov": 23.4,
   "distance": 100
  }
 ],
 "id": "overlay_AF31BF2F_8FA4_8DEF_41BB_6B8D67F4C0E3",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -91.42,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_1_HS_2_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -25.55,
   "hfov": 23.4
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3C852E_8FA4_7D91_41D8_CF2CE37FC9DE",
   "pitch": -7.51,
   "yaw": -93.1,
   "hfov": 8.58,
   "distance": 100
  }
 ],
 "id": "overlay_AF15731C_8FAC_B5B0_41D8_1176A51BA5C0",
 "data": {
  "label": "Circle Point 01b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -93.1,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_1_HS_3_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -7.51,
   "hfov": 8.58
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1, this.camera_D40F25D4_90A5_9CB0_41D0_3ECAB7C27314); this.mainPlayList.set('selectedIndex', 9)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 3.32,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 17,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_1_HS_0_0.png",
      "width": 568,
      "height": 751
     }
    ]
   },
   "pitch": 8.4
  }
 ],
 "id": "overlay_92D47645_8FAF_FF90_41B8_9452C2C85B06",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 3.32,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 21
     }
    ]
   },
   "pitch": 8.4,
   "hfov": 17
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43, this.camera_D40015C6_90A5_9C90_41CD_2EA1D2EAC5A3); this.mainPlayList.set('selectedIndex', 11)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3D4528_8FA4_7D90_41DB_3FA8E9932F0F",
   "pitch": -15.98,
   "yaw": -109.82,
   "hfov": 18.14,
   "distance": 100
  }
 ],
 "id": "overlay_924224F3_8FAC_9C77_41DE_E7B6004BA6C9",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -109.82,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_1_HS_1_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -15.98,
   "hfov": 18.14
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC, this.camera_D41865E0_90A5_9C91_414C_B7A040A75BC0); this.mainPlayList.set('selectedIndex', 6)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3D6529_8FA4_7D93_41DC_21B79BBF30E6",
   "pitch": -15.45,
   "yaw": 149.38,
   "hfov": 15.33,
   "distance": 100
  }
 ],
 "id": "overlay_93666590_8FAD_FCB1_41E0_5AE16C9DD4F9",
 "data": {
  "label": "Circle Point 01b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 149.38,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_1_HS_2_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -15.45,
   "hfov": 15.33
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF, this.camera_D42795EE_90A5_9C91_41CC_D95215C78D18); this.mainPlayList.set('selectedIndex', 13)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -2.41,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 19.89,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_1_HS_0_0.png",
      "width": 658,
      "height": 518
     }
    ]
   },
   "pitch": 2.67
  }
 ],
 "id": "overlay_AED100D3_8FAD_B4B0_41D2_B835B6B9E58D",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -2.41,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845FB7D1_8F6F_9CB0_41DC_3FBD97508B36_1_HS_0_0_0_map.gif",
      "width": 20,
      "height": 16
     }
    ]
   },
   "pitch": 2.67,
   "hfov": 19.89
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3C4534_8FA4_7DF1_41AE_EF6D38A6408C",
   "pitch": -13.35,
   "yaw": 121.04,
   "hfov": 16.5,
   "distance": 50
  }
 ],
 "id": "overlay_A89FA0AD_8FDC_9490_41CA_20750E4A39CB",
 "data": {
  "label": "Circle Arrow 01a Left-UP"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 121.04,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_1_HS_0_0_0_map.gif",
      "width": 26,
      "height": 16
     }
    ]
   },
   "pitch": -13.35,
   "hfov": 16.5
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 22)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 139.43,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 8.81,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_1_HS_1_0.png",
      "width": 292,
      "height": 283
     }
    ]
   },
   "pitch": -4.27
  }
 ],
 "id": "overlay_A91F1AA7_8FDF_9490_41D1_577CAA7CD234",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 139.43,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_1_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -4.27,
   "hfov": 8.81
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 21)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -175.18,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.56,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_1_HS_2_0.png",
      "width": 318,
      "height": 303
     }
    ]
   },
   "pitch": -6.95
  }
 ],
 "id": "overlay_A792FC69_8FDC_F390_41E1_5E612B647C65",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -175.18,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_1_HS_2_0_0_map.gif",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -6.95,
   "hfov": 9.56
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3FB524_8FA4_7D90_41E0_FD8262EB454B",
   "pitch": -16.32,
   "yaw": -140.3,
   "hfov": 14.94,
   "distance": 100
  }
 ],
 "id": "overlay_973BBA92_8F5F_B4B1_41D5_E195B9638063",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -140.3,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_1_HS_0_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -16.32,
   "hfov": 14.94
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 0)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -138.23,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.4,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_1_HS_1_0.png",
      "width": 213,
      "height": 228
     }
    ]
   },
   "pitch": 1.11
  }
 ],
 "id": "overlay_9881E746_8F5C_BD90_41CC_D6CA23B6D346",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -138.23,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_1_HS_1_0_0_map.gif",
      "width": 16,
      "height": 17
     }
    ]
   },
   "pitch": 1.11,
   "hfov": 6.4
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7, this.camera_D431E5FC_90A5_9C71_41D3_E46336B6919F); this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3FF524_8FA4_7D90_41DF_803EE4221B8D",
   "pitch": -1.11,
   "yaw": 50.37,
   "hfov": 12.2,
   "distance": 100
  }
 ],
 "id": "overlay_972FB1C7_8F5D_949F_41BD_D71E5CB9AC84",
 "data": {
  "label": "Arrow 06a"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 50.37,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_1_HS_2_0_0_map.gif",
      "width": 27,
      "height": 16
     }
    ]
   },
   "pitch": -1.11,
   "hfov": 12.2
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC, this.camera_D443D609_90A5_9F93_41BA_6680902C115E); this.mainPlayList.set('selectedIndex', 6)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3E1525_8FA4_7D90_41C6_A14F278E57E3",
   "pitch": -15.04,
   "yaw": 8.15,
   "hfov": 11.36,
   "distance": 100
  }
 ],
 "id": "overlay_9718741D_8FA4_B3B3_41C7_D6595809AD46",
 "data": {
  "label": "Circle 01b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 8.15,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_1_HS_3_0_0_map.gif",
      "width": 26,
      "height": 16
     }
    ]
   },
   "pitch": -15.04,
   "hfov": 11.36
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -13.95,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.63,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_1_HS_0_0.png",
      "width": 151,
      "height": 151
     }
    ]
   },
   "pitch": -1.41
  }
 ],
 "id": "overlay_9C49D790_8F64_7CB0_41C3_A6D240E48020",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -13.95,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -1.41,
   "hfov": 6.63
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 0)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -23.86,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.37,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_1_HS_1_0.png",
      "width": 318,
      "height": 293
     }
    ]
   },
   "pitch": 42.15
  }
 ],
 "id": "overlay_9BA4B708_8F6F_BD90_41DC_C2983477E1E6",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -23.86,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845870EF_8F6C_9490_41E1_6D0C7DB6476A_1_HS_1_0_0_map.gif",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": 42.15,
   "hfov": 10.37
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681, this.camera_D3EB15AB_90A5_9C90_41C5_A5328EA16DC6); this.mainPlayList.set('selectedIndex', 17)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3C0533_8FA4_7DF7_41D3_C4A99622B3C6",
   "pitch": -10.03,
   "yaw": -56.26,
   "hfov": 12.76,
   "distance": 50
  }
 ],
 "id": "overlay_AA04FC09_8FDC_9393_41D0_62AAB7CCA983",
 "data": {
  "label": "Circle Arrow 01a Right-Up"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -56.26,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_1_HS_0_0_0_map.gif",
      "width": 26,
      "height": 16
     }
    ]
   },
   "pitch": -10.03,
   "hfov": 12.76
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7, this.camera_D4991653_90A5_9FB7_41D7_68B76DFB71B4); this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 27.02,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 15.09,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_1_HS_0_0.png",
      "width": 500,
      "height": 683
     }
    ]
   },
   "pitch": -4.66
  }
 ],
 "id": "overlay_AA9C5EBC_8FDD_8CF0_41E0_5F7DC46F058C",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 27.02,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845C43C6_8F6C_7490_41B1_AD89A3FF291B_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 21
     }
    ]
   },
   "pitch": -4.66,
   "hfov": 15.09
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845FD007_8F6F_939E_417A_C81B44CEEECC, this.camera_D4A8F65F_90A5_9FB0_41DA_7D939C1A81CB); this.mainPlayList.set('selectedIndex', 6)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3EF528_8FA4_7D90_41C4_783106BE060A",
   "pitch": -17.16,
   "yaw": 171.89,
   "hfov": 13.49,
   "distance": 100
  }
 ],
 "id": "overlay_9469AA58_8FAC_F7B1_41AB_26495518AB80",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 171.89,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_1_HS_0_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -17.16,
   "hfov": 13.49
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339, this.camera_D399454D_90A5_9D93_41E1_CE82B7E36120); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3D8529_8FA4_7D93_41C9_DB84BE93EE50",
   "pitch": -13.05,
   "yaw": 108.84,
   "hfov": 14.48,
   "distance": 100
  }
 ],
 "id": "overlay_92DBAFD2_8FA4_8CB0_41B7_DCF621460E46",
 "data": {
  "label": "Circle Point 01b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 108.84,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_1_HS_0_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -13.05,
   "hfov": 14.48
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF, this.camera_D391353F_90A5_9DEF_41BF_AB48CC7A6447); this.mainPlayList.set('selectedIndex', 13)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3DB52B_8FA4_7D90_41D0_A204E5DE6044",
   "pitch": -12.34,
   "yaw": -99.86,
   "hfov": 14.52,
   "distance": 100
  }
 ],
 "id": "overlay_92510CBD_8FA4_8CF0_41D7_B17CB954F6C9",
 "data": {
  "label": "Circle Point 01b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -99.86,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_1_HS_1_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -12.34,
   "hfov": 14.52
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3DD52B_8FA4_7D90_41DE_8EE76A597458",
   "pitch": -15.15,
   "yaw": -157.35,
   "hfov": 14.35,
   "distance": 100
  }
 ],
 "id": "overlay_908DA869_8FA5_9393_41B4_127B6DD3EB02",
 "data": {
  "label": "Circle Point 01b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -157.35,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_1_HS_2_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -15.15,
   "hfov": 14.35
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 12)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -36.8,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.79,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_1_HS_3_0.png",
      "width": 360,
      "height": 297
     }
    ]
   },
   "pitch": -5
  }
 ],
 "id": "overlay_924430D0_8FA4_94B0_4189_87793C555ACC",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -36.8,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_1_HS_3_0_0_map.gif",
      "width": 19,
      "height": 16
     }
    ]
   },
   "pitch": -5,
   "hfov": 10.79
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D, this.camera_D37B3517_90A5_9DB0_41B3_5C87D7954D74); this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -109.1,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.63,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_1_HS_0_0.png",
      "width": 488,
      "height": 411
     }
    ]
   },
   "pitch": -2.55
  }
 ],
 "id": "overlay_9969453F_8F64_FDF0_41D8_8CD693DC6161",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -109.1,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5_1_HS_0_0_0_map.gif",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": -2.55,
   "hfov": 14.63
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 11)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 23.23,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 23.11,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_1_HS_0_0.png",
      "width": 767,
      "height": 703
     }
    ]
   },
   "pitch": -4.91
  }
 ],
 "id": "overlay_900DA9BA_8FA4_74F1_41D8_B0F7BA1DCADF",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 23.23,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845DE51F_8F6C_7DB0_41A6_FDB678D68E07_1_HS_0_0_0_map.gif",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": -4.91,
   "hfov": 23.11
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3E3525_8FA4_7D90_417D_A39429FDBB43",
   "pitch": 2.1,
   "yaw": 56.78,
   "hfov": 18.82,
   "distance": 100
  }
 ],
 "id": "overlay_966F5C68_8FA4_9390_41DC_C2BB9FC59AFC",
 "data": {
  "label": "Circle Arrow 07"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 56.78,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": 2.1,
   "hfov": 18.82
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 7)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 156.81,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 16.45,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_1_HS_1_0.png",
      "width": 545,
      "height": 381
     }
    ]
   },
   "pitch": -4.94
  }
 ],
 "id": "overlay_965EE9AA_8FA4_7491_4196_4EEC625405E8",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 156.81,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_1_HS_1_0_0_map.gif",
      "width": 22,
      "height": 16
     }
    ]
   },
   "pitch": -4.94,
   "hfov": 16.45
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339, this.camera_D3C52583_90A5_9C97_41D6_8757FCE24A24); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3E8526_8FA4_7D90_41DD_7AD7200AA6A4",
   "pitch": -13.42,
   "yaw": -41.4,
   "hfov": 11.94,
   "distance": 100
  }
 ],
 "id": "overlay_95EC9A27_8FA4_B79F_41E0_D6D4CDB4640B",
 "data": {
  "label": "Circle Point 01b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -41.4,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_1_HS_2_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -13.42,
   "hfov": 11.94
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24, this.camera_D3B39567_90A5_9D9F_41D7_00186C035033); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3EA526_8FA4_7D90_41BC_455D77AF3328",
   "pitch": -14.58,
   "yaw": -96.64,
   "hfov": 10.17,
   "distance": 100
  }
 ],
 "id": "overlay_9494F4AD_8FA4_9C93_41E0_490C678FC6FD",
 "data": {
  "label": "Circle Point 01b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -96.64,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_1_HS_3_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -14.58,
   "hfov": 10.17
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_1_HS_4_0.png",
      "width": 276,
      "height": 118
     }
    ]
   },
   "pitch": -11.76,
   "yaw": 157.17,
   "hfov": 8.2,
   "distance": 50
  }
 ],
 "id": "overlay_9444F95A_8FA4_95B1_41D7_B15887669FF6",
 "data": {
  "label": "Auditorium"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 157.17,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_1_HS_4_0_map.gif",
      "width": 37,
      "height": 16
     }
    ]
   },
   "pitch": -11.76,
   "hfov": 8.2
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016, this.camera_D3B95576_90A5_9C71_41BA_45F968E3594C); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_CA15CCC5_8F64_8C90_41D2_FBC9A2341929",
   "pitch": -13.28,
   "yaw": 122.27,
   "hfov": 15.2,
   "distance": 100
  }
 ],
 "id": "overlay_B8F52B16_8FBC_95B0_41D1_AFEF4B795E7F",
 "data": {
  "label": "Circle Arrow 01a Right-Up"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 122.27,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0_HS_5_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -13.28,
   "hfov": 15.2
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 6)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 117.52,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 21.02,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_1_HS_0_0.png",
      "width": 703,
      "height": 676
     }
    ]
   },
   "pitch": -8.91
  }
 ],
 "id": "overlay_9406EB9B_8FAB_F4B7_41CA_BD72CB1BE151",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 117.52,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_843D5242_8F6C_F791_41AC_55CBE56DEF64_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -8.91,
   "hfov": 21.02
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7, this.camera_D3809524_90A5_9D90_41E0_ABA080079883); this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3DC532_8FA4_7DF1_41DA_0F70E5F04EFC",
   "pitch": -19.9,
   "yaw": -133.46,
   "hfov": 14.46,
   "distance": 100
  }
 ],
 "id": "overlay_AB87B361_8FA5_B593_41DC_9A42D6D333D9",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -133.46,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_1_HS_0_0_0_map.gif",
      "width": 28,
      "height": 16
     }
    ]
   },
   "pitch": -19.9,
   "hfov": 14.46
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6, this.camera_D388C532_90A5_9DF1_41E1_C81578E64A93); this.mainPlayList.set('selectedIndex', 18)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3DE532_8FA4_7DF1_41C1_C51B7BD64A31",
   "pitch": -7.02,
   "yaw": 103.53,
   "hfov": 11.87,
   "distance": 100
  }
 ],
 "id": "overlay_ABFE1A37_8FDB_97F0_41D3_D5E144368314",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 103.53,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_1_HS_1_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -7.02,
   "hfov": 11.87
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D, this.camera_D3F465B8_90A5_9CF1_41B3_35387FC5AD30); this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -153.8,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 17.33,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_1_HS_0_0.png",
      "width": 576,
      "height": 527
     }
    ]
   },
   "pitch": -6.67
  }
 ],
 "id": "overlay_9AA036B1_8F6C_9CF3_41C7_B6F19EA201AF",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -153.8,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639_1_HS_0_0_0_map.gif",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": -6.67,
   "hfov": 17.33
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_845CA158_8F6C_95B0_41CA_19BDF341B339, this.camera_D3A4D55A_90A5_9DB1_4197_439B1650BED7); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 160.76,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.18,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_1_HS_0_0.png",
      "width": 341,
      "height": 324
     }
    ]
   },
   "pitch": -7.06
  }
 ],
 "id": "overlay_93531C9E_8FAC_8CB0_41D8_6F2F6C5B1999",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 160.76,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842F3859_8F6C_B3B0_41CD_AEAC743307F1_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -7.06,
   "hfov": 10.18
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_842E2AC8_8F6C_7490_41D8_111C8F71D639, this.camera_D4523616_90A5_9FB1_41C9_36109B4A5761); this.mainPlayList.set('selectedIndex', 3)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 153.47,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.53,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_1_HS_0_0.png",
      "width": 384,
      "height": 445
     }
    ]
   },
   "pitch": -0.28
  }
 ],
 "id": "overlay_9BAED96E_8F67_9590_41D9_59B4F3B95628",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 153.47,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 18
     }
    ]
   },
   "pitch": -0.28,
   "hfov": 11.53
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 0)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -91.39,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 12.61,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_1_HS_1_0.png",
      "width": 420,
      "height": 363
     }
    ]
   },
   "pitch": -1.32
  }
 ],
 "id": "overlay_9B3D2F83_8F65_8C90_41E0_B7C80066D6F3",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -91.39,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_1_HS_1_0_0_map.gif",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": -1.32,
   "hfov": 12.61
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_842CBE63_8F6C_8F90_41BF_9EAC36E01DC5, this.camera_D4629623_90A5_9F90_41C5_1EADB9108D0F); this.mainPlayList.set('selectedIndex', 4)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": 59.09,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.92,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_1_HS_2_0.png",
      "width": 264,
      "height": 287
     }
    ]
   },
   "pitch": -1.42
  }
 ],
 "id": "overlay_994508E4_8F65_F490_41CD_AF2E025DD54E",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 59.09,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_1_HS_2_0_0_map.gif",
      "width": 16,
      "height": 17
     }
    ]
   },
   "pitch": -1.42,
   "hfov": 7.92
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 6)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_BA3F6522_8FA4_7D90_41DA_BBF1EBCEF057",
   "pitch": -13.41,
   "yaw": 90.98,
   "hfov": 17.38,
   "distance": 100
  }
 ],
 "id": "overlay_996D731A_8F64_95B0_41B1_48DB711EE454",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 90.98,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_1_HS_3_0_0_map.gif",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -13.41,
   "hfov": 17.38
  }
 ],
 "rollOverDisplay": false
},
{
 "useHandCursor": true,
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 13)"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "items": [
  {
   "yaw": -60.82,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 13.48,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_1_HS_0_0.png",
      "width": 446,
      "height": 378
     }
    ]
   },
   "pitch": -3.83
  }
 ],
 "id": "overlay_AD19FD69_8FAC_8D93_41D6_4167374F851D",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -60.82,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "class": "ImageResourceLevel",
      "url": "media/panorama_842D9ACF_8F6D_9490_41DD_A0CD318BBA83_1_HS_0_0_0_map.gif",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": -3.83,
   "hfov": 13.48
  }
 ],
 "rollOverDisplay": false
},
{
 "layout": "absolute",
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_22BBC2F4_3075_D173_41B4_71F7A3560C34",
 "left": "0%",
 "backgroundOpacity": 1,
 "width": 366,
 "shadowColor": "#000000",
 "paddingBottom": 0,
 "children": [
  "this.Label_22BB22F4_3075_D173_41BB_3ACDC6CCCC83"
 ],
 "borderRadius": 0,
 "minWidth": 1,
 "shadowHorizontalLength": 0,
 "overflow": "scroll",
 "shadowOpacity": 0.3,
 "scrollBarWidth": 10,
 "shadow": true,
 "propagateClick": true,
 "top": 2,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 78,
 "borderSize": 0,
 "verticalAlign": "top",
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "shadowVerticalLength": 0,
 "data": {
  "name": "white block"
 },
 "paddingTop": 0,
 "shadowBlurRadius": 7,
 "paddingLeft": 0,
 "shadowSpread": 1
},
{
 "layout": "absolute",
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_22BBD2F4_3075_D173_41B4_8504C593E6BF",
 "left": 0,
 "backgroundOpacity": 1,
 "width": 366,
 "shadowColor": "#000000",
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "shadowHorizontalLength": 0,
 "overflow": "scroll",
 "shadowOpacity": 0.3,
 "scrollBarWidth": 10,
 "shadow": true,
 "propagateClick": true,
 "top": 86,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0.01
 ],
 "height": 46,
 "borderSize": 0,
 "verticalAlign": "top",
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#5CA1DE"
 ],
 "contentOpaque": false,
 "shadowVerticalLength": 0,
 "visible": false,
 "data": {
  "name": "blue block"
 },
 "paddingTop": 0,
 "shadowBlurRadius": 7,
 "paddingLeft": 0,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "id": "Container_21627DB7_302D_53FD_41B2_58A68D7DB3D4",
 "backgroundOpacity": 0,
 "width": 66,
 "scrollBarWidth": 10,
 "left": "0%",
 "creationPolicy": "inAdvance",
 "children": [
  "this.Container_21F34780_3014_BF93_41A2_9BF700588BEC",
  "this.IconButton_223F0171_3014_B375_41C1_61063C3D73B3"
 ],
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "height": "100%",
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "- COLLAPSE"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_2FBFE191_3AA1_A2D1_4144_E7F6523C83CD",
 "backgroundOpacity": 0,
 "width": 330,
 "scrollBarWidth": 10,
 "children": [
  "this.Container_4521E58D_74A8_853A_418A_CF7FF914DD83",
  "this.IconButton_1AF35943_2D07_479B_41AF_FBC8A1477882"
 ],
 "borderRadius": 0,
 "minWidth": 1,
 "right": 0,
 "overflow": "visible",
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": false,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "height": "100%",
 "contentOpaque": false,
 "data": {
  "name": "- EXPANDED"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "paddingLeft": 0
},
{
 "layout": "horizontal",
 "minHeight": 1,
 "id": "Container_062A782F_1140_E20B_41AF_B3E5DE341773",
 "left": "15%",
 "backgroundOpacity": 1,
 "children": [
  "this.Container_062A682F_1140_E20B_41B0_3071FCBF3DC9",
  "this.Container_062A082F_1140_E20A_4193_DF1A4391DC79"
 ],
 "shadowColor": "#000000",
 "borderRadius": 0,
 "minWidth": 1,
 "shadowHorizontalLength": 0,
 "right": "15%",
 "overflow": "scroll",
 "shadowOpacity": 0.3,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "shadow": true,
 "propagateClick": false,
 "top": "10%",
 "paddingRight": 0,
 "bottom": "10%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "shadowVerticalLength": 0,
 "data": {
  "name": "Global"
 },
 "paddingTop": 0,
 "shadowBlurRadius": 25,
 "paddingLeft": 0,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "id": "Container_062A9830_1140_E215_41A7_5F2BBE5C20E4",
 "left": "15%",
 "backgroundOpacity": 0,
 "children": [
  "this.IconButton_062A8830_1140_E215_419D_3439F16CCB3E"
 ],
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "right": "15%",
 "overflow": "visible",
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": false,
 "top": "10%",
 "verticalAlign": "top",
 "paddingRight": 20,
 "bottom": "80%",
 "scrollBarColor": "#000000",
 "scrollBarOpacity": 0.5,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "right",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "Container X global"
 },
 "paddingTop": 20,
 "layout": "vertical",
 "paddingLeft": 0
},
{
 "layout": "absolute",
 "minHeight": 1,
 "id": "Container_39A197B1_0C06_62AF_419A_D15E4DDD2528",
 "left": "15%",
 "backgroundOpacity": 1,
 "children": [
  "this.Container_3A67552A_0C3A_67BD_4195_ECE46CCB34EA",
  "this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0"
 ],
 "shadowColor": "#000000",
 "borderRadius": 0,
 "minWidth": 1,
 "shadowHorizontalLength": 0,
 "right": "15%",
 "overflow": "visible",
 "shadowOpacity": 0.3,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "shadow": true,
 "propagateClick": true,
 "top": "10%",
 "paddingRight": 0,
 "bottom": "10%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "center",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "shadowVerticalLength": 0,
 "data": {
  "name": "Global"
 },
 "paddingTop": 0,
 "shadowBlurRadius": 25,
 "paddingLeft": 0,
 "shadowSpread": 1
},
{
 "layout": "horizontal",
 "minHeight": 1,
 "id": "Container_221C1648_0C06_E5FD_4180_8A2E8B66315E",
 "left": "15%",
 "backgroundOpacity": 1,
 "children": [
  "this.WebFrame_22F9EEFF_0C1A_2293_4165_411D4444EFEA"
 ],
 "shadowColor": "#000000",
 "borderRadius": 0,
 "minWidth": 1,
 "shadowHorizontalLength": 0,
 "right": "15%",
 "overflow": "scroll",
 "shadowOpacity": 0.3,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "shadow": true,
 "propagateClick": true,
 "top": "10%",
 "paddingRight": 0,
 "bottom": "10%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "shadowVerticalLength": 0,
 "data": {
  "name": "Global"
 },
 "paddingTop": 0,
 "shadowBlurRadius": 25,
 "paddingLeft": 0,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "id": "Container_221B3648_0C06_E5FD_4199_FCE031AE003B",
 "left": "15%",
 "backgroundOpacity": 0,
 "children": [
  "this.IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF"
 ],
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "right": "15%",
 "overflow": "visible",
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": true,
 "top": "10%",
 "verticalAlign": "top",
 "paddingRight": 20,
 "bottom": "80%",
 "scrollBarColor": "#000000",
 "scrollBarOpacity": 0.5,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "right",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "Container X global"
 },
 "paddingTop": 20,
 "layout": "vertical",
 "paddingLeft": 0
},
{
 "layout": "vertical",
 "minHeight": 1,
 "id": "Container_2A193C4C_0D3B_DFF0_4161_A2CD128EF536",
 "left": "15%",
 "backgroundOpacity": 1,
 "children": [
  "this.Container_2A19EC4C_0D3B_DFF0_414D_37145C22C5BC"
 ],
 "shadowColor": "#000000",
 "borderRadius": 0,
 "minWidth": 1,
 "shadowHorizontalLength": 0,
 "right": "15%",
 "overflow": "visible",
 "shadowOpacity": 0.3,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "shadow": true,
 "propagateClick": true,
 "top": "10%",
 "paddingRight": 0,
 "bottom": "10%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "center",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "shadowVerticalLength": 0,
 "data": {
  "name": "Global"
 },
 "paddingTop": 0,
 "shadowBlurRadius": 25,
 "paddingLeft": 0,
 "shadowSpread": 1
},
{
 "layout": "horizontal",
 "minHeight": 1,
 "id": "Container_1E19923C_57F1_802D_41C4_18DBE75E48C1",
 "left": "15%",
 "backgroundOpacity": 1,
 "children": [
  "this.Container_1E19E23C_57F1_802D_41D1_9B8B4D1D2BBD",
  "this.Container_1E19D23C_57F1_802D_41B0_92437DF80B82"
 ],
 "shadowColor": "#000000",
 "borderRadius": 0,
 "minWidth": 1,
 "shadowHorizontalLength": 0,
 "right": "15%",
 "overflow": "scroll",
 "shadowOpacity": 0.3,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "shadow": true,
 "propagateClick": false,
 "top": "10%",
 "paddingRight": 0,
 "bottom": "10%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "shadowVerticalLength": 0,
 "data": {
  "name": "Global"
 },
 "paddingTop": 0,
 "shadowBlurRadius": 25,
 "paddingLeft": 0,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "id": "Container_1E18A23C_57F1_802D_41B9_D08FA26C7F4C",
 "left": "15%",
 "backgroundOpacity": 0,
 "children": [
  "this.IconButton_1E18B23C_57F1_802D_41C8_61C0F9BCC1FF"
 ],
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "right": "15%",
 "overflow": "visible",
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": false,
 "top": "10%",
 "verticalAlign": "top",
 "paddingRight": 20,
 "bottom": "80%",
 "scrollBarColor": "#000000",
 "scrollBarOpacity": 0.5,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "right",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "Container X global"
 },
 "paddingTop": 20,
 "layout": "vertical",
 "paddingLeft": 0
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_1_HS_2_0.png",
   "width": 1220,
   "height": 1110
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3CF530_8FA4_7DF1_41D8_749DBA948DDA",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_84373C83_8F6F_8C90_41BC_32E19352FCB7_1_HS_3_0.png",
   "width": 1220,
   "height": 1110
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3D8531_8FA4_7DF3_41B5_CFF56EDEDD06",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_8492EAC5_8F6C_9490_41E0_F2631C6C9B88_1_HS_1_0.png",
   "width": 1200,
   "height": 1440
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA38A51E_8FA4_7DB1_41BA_0A0C6C3897DC",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_1_HS_2_0.png",
   "width": 1080,
   "height": 720
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3C552D_8FA4_7D90_41C7_545C1ADFCFC8",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 22,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_845C0F60_8F6C_8D91_41D7_3BB4ABE69CAF_1_HS_3_0.png",
   "width": 1000,
   "height": 660
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3C852E_8FA4_7D91_41D8_CF2CE37FC9DE",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_1_HS_1_0.png",
   "width": 1080,
   "height": 720
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3D4528_8FA4_7D90_41DB_3FA8E9932F0F",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 22,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_845CA158_8F6C_95B0_41CA_19BDF341B339_1_HS_2_0.png",
   "width": 1000,
   "height": 660
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3D6529_8FA4_7D93_41DC_21B79BBF30E6",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_84368E0C_8F6C_8F91_41C6_B2659AAC79AE_1_HS_0_0.png",
   "width": 1220,
   "height": 1110
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3C4534_8FA4_7DF1_41AE_EF6D38A6408C",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_1_HS_0_0.png",
   "width": 1080,
   "height": 720
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3FB524_8FA4_7D90_41E0_FD8262EB454B",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_1_HS_2_0.png",
   "width": 480,
   "height": 420
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3FF524_8FA4_7D90_41DF_803EE4221B8D",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 22,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_843C7C87_8F6C_8C9F_41DC_5549EAD85016_1_HS_3_0.png",
   "width": 1000,
   "height": 900
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3E1525_8FA4_7D90_41C6_A14F278E57E3",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_845C79A0_8F6F_B490_41BE_B9369C61C1D6_1_HS_0_0.png",
   "width": 1220,
   "height": 1110
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3C0533_8FA4_7DF7_41D3_C4A99622B3C6",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_842EE310_8F6F_B5B0_41D2_7A1B0CA48D24_1_HS_0_0.png",
   "width": 1080,
   "height": 720
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3EF528_8FA4_7D90_41C4_783106BE060A",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 22,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_1_HS_0_0.png",
   "width": 1000,
   "height": 660
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3D8529_8FA4_7D93_41C9_DB84BE93EE50",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 22,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_1_HS_1_0.png",
   "width": 1000,
   "height": 660
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3DB52B_8FA4_7D90_41D0_A204E5DE6044",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 22,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_8429EC86_8F6C_8C90_41BE_AB1C24B8AB43_1_HS_2_0.png",
   "width": 1000,
   "height": 660
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3DD52B_8FA4_7D90_41DE_8EE76A597458",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_1_HS_0_0.png",
   "width": 800,
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3E3525_8FA4_7D90_417D_A39429FDBB43",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 22,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_1_HS_2_0.png",
   "width": 1000,
   "height": 660
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3E8526_8FA4_7D90_41DD_7AD7200AA6A4",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 22,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_1_HS_3_0.png",
   "width": 1000,
   "height": 660
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3EA526_8FA4_7D90_41BC_455D77AF3328",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 22,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_845FD007_8F6F_939E_417A_C81B44CEEECC_0_HS_5_0.png",
   "width": 1000,
   "height": 660
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_CA15CCC5_8F64_8C90_41D2_FBC9A2341929",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_1_HS_0_0.png",
   "width": 1080,
   "height": 900
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3DC532_8FA4_7DF1_41DA_0F70E5F04EFC",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 22,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_842B376C_8F6F_9D91_41DC_66BF3E9D0681_1_HS_1_0.png",
   "width": 1000,
   "height": 660
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3DE532_8FA4_7DF1_41C1_C51B7BD64A31",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "class": "ImageResourceLevel",
   "url": "media/panorama_84329653_8F6D_9FB0_41D5_F5354A3F8D2D_1_HS_3_0.png",
   "width": 1080,
   "height": 720
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_BA3F6522_8FA4_7D90_41DA_BBF1EBCEF057",
 "frameDuration": 41
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "horizontalAlign": "left",
 "data": {
  "name": "text 1"
 },
 "minHeight": 1,
 "id": "Label_22BB22F4_3075_D173_41BB_3ACDC6CCCC83",
 "backgroundOpacity": 0,
 "width": 358.2,
 "borderRadius": 0,
 "minWidth": 1,
 "right": 0.8,
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": true,
 "fontWeight": "bold",
 "top": 10,
 "verticalAlign": "top",
 "paddingRight": 0,
 "borderSize": 0,
 "height": 57.4,
 "fontSize": "42px",
 "class": "Label",
 "click": "this.openLink('http://www.bsolpk.org', '_blank')",
 "text": "Blackstone College",
 "fontColor": "#000000",
 "fontStyle": "italic",
 "paddingTop": 0,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_21F34780_3014_BF93_41A2_9BF700588BEC",
 "backgroundOpacity": 0.4,
 "width": 36,
 "scrollBarWidth": 10,
 "left": "0%",
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#000000"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "data": {
  "name": "Container black"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "height": "100%",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "IconButton_223F0171_3014_B375_41C1_61063C3D73B3",
 "left": 10,
 "width": 50,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "transparencyActive": true,
 "shadow": false,
 "propagateClick": true,
 "iconURL": "skin/IconButton_223F0171_3014_B375_41C1_61063C3D73B3.png",
 "top": "40%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "40%",
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_223F0171_3014_B375_41C1_61063C3D73B3_rollover.png",
 "mode": "push",
 "horizontalAlign": "center",
 "class": "IconButton",
 "click": "this.setComponentVisibility(this.Container_22BB12F4_3075_D173_4184_EC3BC4955417, false, 0, null, null, false); this.setComponentVisibility(this.Container_21627DB7_302D_53FD_41B2_58A68D7DB3D4, false, 0, null, null, false); this.setComponentVisibility(this.Container_2FBFE191_3AA1_A2D1_4144_E7F6523C83CD, true, 0, null, null, false)",
 "maxHeight": 80,
 "data": {
  "name": "IconButton arrow"
 },
 "paddingTop": 0,
 "maxWidth": 80,
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "height": "100%",
 "id": "Container_4521E58D_74A8_853A_418A_CF7FF914DD83",
 "backgroundOpacity": 0.3,
 "children": [
  "this.Container_0B85764A_2D07_4D95_41A5_3AC872515A8C"
 ],
 "scrollBarWidth": 10,
 "left": "0%",
 "paddingBottom": 0,
 "width": "90%",
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "Container"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "IconButton_1AF35943_2D07_479B_41AF_FBC8A1477882",
 "backgroundOpacity": 0,
 "width": 50,
 "right": 9,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "transparencyActive": true,
 "shadow": false,
 "propagateClick": true,
 "iconURL": "skin/IconButton_1AF35943_2D07_479B_41AF_FBC8A1477882.png",
 "top": "40%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "40%",
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_1AF35943_2D07_479B_41AF_FBC8A1477882_rollover.png",
 "mode": "push",
 "horizontalAlign": "center",
 "class": "IconButton",
 "click": "this.setComponentVisibility(this.Container_2FBFE191_3AA1_A2D1_4144_E7F6523C83CD, false, 0, null, null, false); this.setComponentVisibility(this.Container_22BB12F4_3075_D173_4184_EC3BC4955417, true, 0, null, null, false); this.setComponentVisibility(this.Container_21627DB7_302D_53FD_41B2_58A68D7DB3D4, true, 0, null, null, false)",
 "maxHeight": 50,
 "data": {
  "name": "IconButton collapse"
 },
 "paddingTop": 0,
 "maxWidth": 50,
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "height": "100%",
 "id": "Container_062A682F_1140_E20B_41B0_3071FCBF3DC9",
 "backgroundOpacity": 1,
 "children": [
  "this.Image_062A182F_1140_E20B_41B0_9CB8FFD6AA5A"
 ],
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "width": "85%",
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#000000"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "center",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "-left"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "height": "100%",
 "id": "Container_062A082F_1140_E20A_4193_DF1A4391DC79",
 "backgroundOpacity": 1,
 "children": [
  "this.Container_062A3830_1140_E215_4195_1698933FE51C",
  "this.Container_062A2830_1140_E215_41AA_EB25B7BD381C",
  "this.Container_062AE830_1140_E215_4180_196ED689F4BD"
 ],
 "scrollBarWidth": 10,
 "paddingBottom": 20,
 "width": "50%",
 "borderRadius": 0,
 "minWidth": 460,
 "overflow": "visible",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 50,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#0069A3",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "-right"
 },
 "paddingTop": 20,
 "layout": "vertical",
 "scrollBarOpacity": 0.51,
 "paddingLeft": 50
},
{
 "minHeight": 50,
 "id": "IconButton_062A8830_1140_E215_419D_3439F16CCB3E",
 "iconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E.jpg",
 "backgroundOpacity": 0,
 "width": "25%",
 "borderRadius": 0,
 "minWidth": 50,
 "paddingBottom": 0,
 "transparencyActive": false,
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E_rollover.jpg",
 "mode": "push",
 "horizontalAlign": "center",
 "class": "IconButton",
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, false, 0, null, null, false)",
 "pressedIconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E_pressed.jpg",
 "maxHeight": 60,
 "data": {
  "name": "X"
 },
 "paddingLeft": 0,
 "paddingTop": 0,
 "maxWidth": 60,
 "cursor": "hand",
 "height": "75%"
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_3A67552A_0C3A_67BD_4195_ECE46CCB34EA",
 "backgroundOpacity": 0.3,
 "children": [
  "this.IconButton_38922473_0C06_2593_4199_C585853A1AB3"
 ],
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 140,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "header"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "id": "ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0",
 "width": "100%",
 "scrollBarWidth": 10,
 "left": 0,
 "selectedItemLabelFontWeight": "bold",
 "borderRadius": 5,
 "minWidth": 1,
 "itemLabelGap": 7,
 "itemLabelFontColor": "#666666",
 "paddingBottom": 70,
 "playList": "this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist",
 "rollOverItemThumbnailShadowBlurRadius": 0,
 "verticalAlign": "middle",
 "selectedItemLabelFontColor": "#04A3E1",
 "itemPaddingBottom": 3,
 "rollOverItemThumbnailShadowVerticalLength": 0,
 "itemBackgroundColorDirection": "vertical",
 "paddingRight": 70,
 "scrollBarColor": "#04A3E1",
 "itemLabelFontStyle": "italic",
 "scrollBarOpacity": 0.5,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "ThumbnailGrid",
 "itemMode": "normal",
 "selectedItemThumbnailShadowVerticalLength": 0,
 "itemThumbnailHeight": 125,
 "itemOpacity": 1,
 "itemLabelHorizontalAlign": "center",
 "gap": 26,
 "itemMaxWidth": 1000,
 "itemLabelFontFamily": "Oswald",
 "rollOverItemThumbnailShadowColor": "#04A3E1",
 "height": "92%",
 "itemMaxHeight": 1000,
 "itemThumbnailWidth": 220,
 "selectedItemThumbnailShadowBlurRadius": 16,
 "itemBorderRadius": 0,
 "paddingLeft": 70,
 "paddingTop": 10,
 "itemHorizontalAlign": "center",
 "itemPaddingLeft": 3,
 "itemLabelPosition": "bottom",
 "selectedItemThumbnailShadow": true,
 "minHeight": 1,
 "backgroundOpacity": 0,
 "itemThumbnailShadow": false,
 "rollOverItemLabelFontColor": "#04A3E1",
 "itemBackgroundOpacity": 0,
 "itemThumbnailBorderRadius": 0,
 "selectedItemThumbnailShadowHorizontalLength": 0,
 "itemPaddingTop": 3,
 "itemBackgroundColor": [],
 "shadow": false,
 "propagateClick": true,
 "itemBackgroundColorRatios": [],
 "bottom": -0.2,
 "itemWidth": 220,
 "itemThumbnailOpacity": 1,
 "horizontalAlign": "center",
 "itemPaddingRight": 3,
 "itemMinHeight": 50,
 "itemLabelFontWeight": "normal",
 "itemLabelTextDecoration": "none",
 "scrollBarMargin": 2,
 "rollOverItemThumbnailShadow": true,
 "itemHeight": 160,
 "itemVerticalAlign": "top",
 "itemLabelFontSize": 16,
 "rollOverItemThumbnailShadowHorizontalLength": 8,
 "itemMinWidth": 50,
 "itemThumbnailScaleMode": "fit_outside",
 "data": {
  "name": "ThumbnailList"
 }
},
{
 "minHeight": 1,
 "id": "WebFrame_22F9EEFF_0C1A_2293_4165_411D4444EFEA",
 "backgroundOpacity": 1,
 "width": "100%",
 "insetBorder": false,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "url": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14377.55330038866!2d-73.99492968084243!3d40.75084469078082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9f775f259%3A0x999668d0d7c3fd7d!2s400+5th+Ave%2C+New+York%2C+NY+10018!5e0!3m2!1ses!2sus!4v1467271743182\" width=\"600\" height=\"450\" frameborder=\"0\" style=\"border:0\" allowfullscreen>",
 "shadow": false,
 "propagateClick": true,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF"
 ],
 "class": "WebFrame",
 "backgroundColorDirection": "vertical",
 "scrollEnabled": true,
 "data": {
  "name": "WebFrame"
 },
 "paddingTop": 0,
 "height": "100%",
 "paddingLeft": 0
},
{
 "minHeight": 50,
 "id": "IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF",
 "iconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF.jpg",
 "backgroundOpacity": 0,
 "width": "25%",
 "borderRadius": 0,
 "minWidth": 50,
 "paddingBottom": 0,
 "transparencyActive": false,
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF_rollover.jpg",
 "mode": "push",
 "horizontalAlign": "center",
 "class": "IconButton",
 "click": "this.setComponentVisibility(this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7, false, 0, null, null, false)",
 "pressedIconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF_pressed.jpg",
 "maxHeight": 60,
 "data": {
  "name": "X"
 },
 "paddingLeft": 0,
 "paddingTop": 0,
 "maxWidth": 60,
 "cursor": "hand",
 "height": "75%"
},
{
 "minHeight": 1,
 "height": "100%",
 "id": "Container_2A19EC4C_0D3B_DFF0_414D_37145C22C5BC",
 "backgroundOpacity": 0.3,
 "children": [
  "this.ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9C",
  "this.IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482",
  "this.IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510",
  "this.IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1"
 ],
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "visible",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "Container photo"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "height": "100%",
 "id": "Container_1E19E23C_57F1_802D_41D1_9B8B4D1D2BBD",
 "backgroundOpacity": 1,
 "children": [
  "this.Image_1E19C23C_57F1_802D_41D1_9DC72DB5C1E1"
 ],
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "width": "55%",
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#000000"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "center",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "-left"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "height": "100%",
 "id": "Container_1E19D23C_57F1_802D_41B0_92437DF80B82",
 "backgroundOpacity": 1,
 "children": [
  "this.Container_1E18223C_57F1_802D_41D5_C1ECF1EB519F",
  "this.Container_1E18323C_57F1_802D_41AC_3EB4DE555BBC",
  "this.Container_1E18523C_57F1_802D_41B1_88C86CD9A273"
 ],
 "scrollBarWidth": 10,
 "paddingBottom": 20,
 "width": "45%",
 "borderRadius": 0,
 "minWidth": 460,
 "overflow": "visible",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 60,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#0069A3",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "-right"
 },
 "paddingTop": 20,
 "layout": "vertical",
 "scrollBarOpacity": 0.51,
 "paddingLeft": 60
},
{
 "minHeight": 50,
 "id": "IconButton_1E18B23C_57F1_802D_41C8_61C0F9BCC1FF",
 "iconURL": "skin/IconButton_1E18B23C_57F1_802D_41C8_61C0F9BCC1FF.jpg",
 "backgroundOpacity": 0,
 "width": "25%",
 "borderRadius": 0,
 "minWidth": 50,
 "paddingBottom": 0,
 "transparencyActive": false,
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_1E18B23C_57F1_802D_41C8_61C0F9BCC1FF_rollover.jpg",
 "mode": "push",
 "horizontalAlign": "center",
 "class": "IconButton",
 "click": "this.setComponentVisibility(this.Container_1E18823C_57F1_802D_41C1_C325A6BB2CA9, false, 0, null, null, false)",
 "pressedIconURL": "skin/IconButton_1E18B23C_57F1_802D_41C8_61C0F9BCC1FF_pressed.jpg",
 "maxHeight": 60,
 "data": {
  "name": "X"
 },
 "paddingLeft": 0,
 "paddingTop": 0,
 "maxWidth": 60,
 "cursor": "hand",
 "height": "75%"
},
{
 "minHeight": 1,
 "height": "100%",
 "id": "Container_0B85764A_2D07_4D95_41A5_3AC872515A8C",
 "backgroundOpacity": 0.7,
 "children": [
  "this.Image_0435F73B_2D0F_4BF4_4181_65F86A8DAC19",
  "this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE",
  "this.Container_19256A12_2D07_45B5_41AB_E9DE96B2DFF3",
  "this.Container_2A2CB53C_310E_0014_41C3_AB834B10253B",
  "this.Container_159EADDD_31FA_0014_41C8_8A5203EC627B",
  "this.Container_17569D7D_31FA_0015_41C4_CBC688763A8D",
  "this.Container_1758A215_31FA_0014_41B6_9A4A5384548B",
  "this.Container_17EBA2B7_3106_0014_41A9_D6C96D0633AE",
  "this.Container_168D8311_3106_01EC_41B0_F2D40886AB88"
 ],
 "scrollBarWidth": 10,
 "left": "0%",
 "paddingBottom": 40,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 40,
 "backgroundColorRatios": [
  0
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#000000"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "- Buttons set"
 },
 "paddingTop": 40,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 40
},
{
 "minHeight": 1,
 "height": "100%",
 "id": "Image_062A182F_1140_E20B_41B0_9CB8FFD6AA5A",
 "width": "100%",
 "left": "0%",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "url": "skin/Image_062A182F_1140_E20B_41B0_9CB8FFD6AA5A.jpg",
 "shadow": false,
 "propagateClick": false,
 "top": "0%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "borderSize": 0,
 "horizontalAlign": "center",
 "class": "Image",
 "maxHeight": 1000,
 "data": {
  "name": "Image"
 },
 "paddingTop": 0,
 "maxWidth": 2000,
 "scaleMode": "fit_outside",
 "paddingLeft": 0
},
{
 "minHeight": 0,
 "scrollBarOpacity": 0.5,
 "id": "Container_062A3830_1140_E215_4195_1698933FE51C",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 60,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "right",
 "backgroundColorDirection": "vertical",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "Container space"
 },
 "paddingTop": 20,
 "layout": "horizontal",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "minHeight": 520,
 "height": "100%",
 "id": "Container_062A2830_1140_E215_41AA_EB25B7BD381C",
 "backgroundOpacity": 0.3,
 "children": [
  "this.HTMLText_062AD830_1140_E215_41B0_321699661E7F",
  "this.Button_062AF830_1140_E215_418D_D2FC11B12C47"
 ],
 "scrollBarWidth": 10,
 "paddingBottom": 30,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 100,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#E73B2C",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "Container text"
 },
 "paddingTop": 0,
 "layout": "vertical",
 "scrollBarOpacity": 0.79,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_062AE830_1140_E215_4180_196ED689F4BD",
 "backgroundOpacity": 0.3,
 "width": 370,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 40,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "data": {
  "name": "Container space"
 },
 "paddingTop": 0,
 "layout": "horizontal",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 50,
 "id": "IconButton_38922473_0C06_2593_4199_C585853A1AB3",
 "iconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3.jpg",
 "backgroundOpacity": 0,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 50,
 "right": 20,
 "transparencyActive": false,
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": true,
 "top": 20,
 "verticalAlign": "top",
 "paddingRight": 0,
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3_rollover.jpg",
 "mode": "push",
 "horizontalAlign": "right",
 "class": "IconButton",
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, false, 0, null, null, false)",
 "pressedIconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3_pressed.jpg",
 "maxHeight": 60,
 "data": {
  "name": "IconButton X"
 },
 "paddingTop": 0,
 "maxWidth": 60,
 "cursor": "hand",
 "height": "36.14%",
 "paddingLeft": 0
},
{
 "toolTipPaddingTop": 4,
 "toolTipBorderSize": 1,
 "id": "ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9C",
 "toolTipPaddingRight": 6,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "left": "0%",
 "paddingBottom": 0,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "toolTipPaddingLeft": 6,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "toolTipDisplayTime": 600,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "toolTipBorderRadius": 3,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#0066FF",
 "paddingRight": 0,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "toolTipShadowSpread": 0,
 "borderSize": 0,
 "progressBorderColor": "#FFFFFF",
 "toolTipBorderColor": "#767676",
 "playbackBarHeadOpacity": 1,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "class": "ViewerArea",
 "displayTooltipInTouchScreens": true,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "height": "100%",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "toolTipOpacity": 1,
 "toolTipFontSize": 12,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "toolTipTextShadowColor": "#000000",
 "playbackBarRight": 0,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowBlurRadius": 3,
 "progressBarBorderSize": 0,
 "playbackBarProgressBorderSize": 0,
 "toolTipPaddingBottom": 4,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowColor": "#333333",
 "transitionDuration": 500,
 "paddingTop": 0,
 "playbackBarBorderRadius": 0,
 "paddingLeft": 0,
 "minHeight": 1,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipShadowOpacity": 1,
 "toolTipFontStyle": "normal",
 "progressLeft": 0,
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowHorizontalLength": 0,
 "playbackBarBorderSize": 0,
 "shadow": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowVerticalLength": 0,
 "transitionMode": "blending",
 "toolTipFontFamily": "Arial",
 "propagateClick": true,
 "playbackBarBackgroundOpacity": 1,
 "top": "0%",
 "playbackBarHeadShadowColor": "#000000",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadowHorizontalLength": 0,
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#F6F6F6",
 "toolTipFontColor": "#606060",
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "data": {
  "name": "Viewer photoalbum 1"
 }
},
{
 "minHeight": 50,
 "id": "IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482",
 "left": 10,
 "iconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482.png",
 "backgroundOpacity": 0,
 "width": "14.22%",
 "borderRadius": 0,
 "minWidth": 50,
 "paddingBottom": 0,
 "transparencyActive": false,
 "shadow": false,
 "propagateClick": true,
 "top": "20%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "20%",
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482_rollover.png",
 "mode": "push",
 "horizontalAlign": "center",
 "class": "IconButton",
 "pressedIconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482_pressed.png",
 "maxHeight": 60,
 "data": {
  "name": "IconButton <"
 },
 "paddingTop": 0,
 "maxWidth": 60,
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "minHeight": 50,
 "id": "IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510.png",
 "right": 10,
 "width": "14.22%",
 "borderRadius": 0,
 "minWidth": 50,
 "paddingBottom": 0,
 "transparencyActive": false,
 "shadow": false,
 "propagateClick": true,
 "top": "20%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "20%",
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510_rollover.png",
 "mode": "push",
 "horizontalAlign": "center",
 "class": "IconButton",
 "pressedIconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510_pressed.png",
 "maxHeight": 60,
 "data": {
  "name": "IconButton >"
 },
 "paddingTop": 0,
 "maxWidth": 60,
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "minHeight": 50,
 "id": "IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1",
 "iconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1.jpg",
 "backgroundOpacity": 0,
 "width": "10%",
 "borderRadius": 0,
 "minWidth": 50,
 "right": 20,
 "transparencyActive": false,
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": true,
 "top": 20,
 "verticalAlign": "top",
 "paddingRight": 0,
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1_rollover.jpg",
 "mode": "push",
 "horizontalAlign": "right",
 "class": "IconButton",
 "click": "this.setComponentVisibility(this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E, false, 0, null, null, false)",
 "pressedIconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1_pressed.jpg",
 "maxHeight": 60,
 "data": {
  "name": "IconButton X"
 },
 "paddingTop": 0,
 "maxWidth": 60,
 "cursor": "hand",
 "height": "10%",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "height": "100%",
 "id": "Image_1E19C23C_57F1_802D_41D1_9DC72DB5C1E1",
 "width": "100%",
 "left": "0%",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "url": "skin/Image_1E19C23C_57F1_802D_41D1_9DC72DB5C1E1.jpg",
 "shadow": false,
 "propagateClick": false,
 "top": "0%",
 "verticalAlign": "bottom",
 "paddingRight": 0,
 "borderSize": 0,
 "horizontalAlign": "center",
 "class": "Image",
 "maxHeight": 1000,
 "data": {
  "name": "Image40635"
 },
 "paddingTop": 0,
 "maxWidth": 2000,
 "scaleMode": "fit_outside",
 "paddingLeft": 0
},
{
 "minHeight": 0,
 "height": "5%",
 "id": "Container_1E18223C_57F1_802D_41D5_C1ECF1EB519F",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "right",
 "backgroundColorDirection": "vertical",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "Container space"
 },
 "paddingTop": 20,
 "layout": "horizontal",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 520,
 "height": "100%",
 "id": "Container_1E18323C_57F1_802D_41AC_3EB4DE555BBC",
 "backgroundOpacity": 0.3,
 "children": [
  "this.HTMLText_1E18123C_57F1_802D_41D2_B0CD0D6533F4",
  "this.Container_1E18623C_57F1_802D_41D5_C4D10C61A206"
 ],
 "scrollBarWidth": 10,
 "paddingBottom": 30,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 100,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#E73B2C",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "Container text"
 },
 "paddingTop": 0,
 "layout": "vertical",
 "scrollBarOpacity": 0.79,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_1E18523C_57F1_802D_41B1_88C86CD9A273",
 "backgroundOpacity": 0.3,
 "width": 370,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 40,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "data": {
  "name": "Container space"
 },
 "paddingTop": 0,
 "layout": "horizontal",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 30,
 "height": "36.02%",
 "id": "Image_0435F73B_2D0F_4BF4_4181_65F86A8DAC19",
 "width": "100%",
 "left": "0%",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "minWidth": 40,
 "paddingBottom": 0,
 "url": "skin/Image_0435F73B_2D0F_4BF4_4181_65F86A8DAC19.gif",
 "shadow": false,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "top",
 "paddingRight": 0,
 "borderSize": 0,
 "horizontalAlign": "left",
 "class": "Image",
 "click": "this.openLink('http://www.bsolpk.org', '_blank')",
 "maxHeight": 1095,
 "data": {
  "name": "Image Company"
 },
 "paddingTop": 0,
 "maxWidth": 1095,
 "cursor": "hand",
 "scaleMode": "fit_inside",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE",
 "backgroundOpacity": 0,
 "children": [
  "this.Container_208C289A_3033_51B4_41BC_C3F8D8B8F86D",
  "this.Button_0AEB5577_2D08_CE7B_41B6_192923248F4E",
  "this.Container_106C4A62_2D09_C594_41C0_0D00619DF541",
  "this.Button_0399826A_2D79_4594_41BA_934A50D0E6B4",
  "this.Container_15283BED_2D08_DA6F_41C5_5635F0C6DB03",
  "this.Button_0A054365_2D09_CB9F_4145_8C365B373D19",
  "this.Container_152401E8_2D0B_4694_41C5_9141C985F9C3",
  "this.Button_0B73474A_2D18_CB95_41B5_180037BA80BC",
  "this.Container_1BA343A6_2D0B_4A9D_41A8_3A02573B3B89",
  "this.Button_1D2C4FDF_2D7F_BAAB_4198_FBD1E9E469FF",
  "this.Container_146FF082_2D09_C695_41C4_13DE74CDAF5E",
  "this.Button_1D0C50DE_2D07_C6AD_41C1_CF4547A6CFAB",
  "this.Container_207ECEAD_3035_51EC_41A3_EE49910C654D"
 ],
 "scrollBarWidth": 10,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "right": "0%",
 "overflow": "scroll",
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": true,
 "top": "26%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "26%",
 "borderSize": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "-Level 1"
 },
 "paddingTop": 0,
 "layout": "vertical",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_19256A12_2D07_45B5_41AB_E9DE96B2DFF3",
 "left": "0%",
 "backgroundOpacity": 0,
 "children": [
  "this.Container_193B8A52_2D1B_C5B5_41C3_F44FF520A3F0",
  "this.HTMLText_29DD1615_3597_79DF_41C4_7593739E5260",
  "this.Container_2B9EE463_3593_BA7B_4195_8E8F4568BB13",
  "this.Container_283049D5_35F3_AA5F_419D_20B6A59ABCA6"
 ],
 "scrollBarWidth": 10,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "bottom",
 "paddingRight": 0,
 "bottom": "0%",
 "scrollBarColor": "#000000",
 "height": 130,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 5,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "-Container footer"
 },
 "paddingTop": 0,
 "layout": "vertical",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_2A2CB53C_310E_0014_41C3_AB834B10253B",
 "left": "0%",
 "backgroundOpacity": 0,
 "children": [
  "this.Button_2A2DA53B_310E_001C_41C7_8885E712C50B",
  "this.Container_2A2DB53B_310E_001C_41BA_0206228E495C",
  "this.Container_1303E3BB_3106_001D_41C8_60D6F4D70B2F",
  "this.Button_2A2D853B_310E_001C_41C4_1C2E2BAFC35D",
  "this.Button_2A2DE53B_310E_001C_41BB_C7AB6950A4DD",
  "this.Button_2A2C253B_310E_001C_41B6_D3A7F4F68C3E",
  "this.Button_2A2C053B_310E_001C_41A2_583DE489828C",
  "this.Button_2A2C753B_310E_001C_41C4_B649CCC20E3D",
  "this.Button_2A2C553C_310E_0014_41C4_86393D0ADCC7",
  "this.Button_15EF2665_3106_0035_41AE_9BACA1A48D02",
  "this.Button_15F5A318_3106_001C_41C5_9AA2EF2184CF",
  "this.Button_1203FDB8_3106_001C_41B6_C9BE8EDD0DA9",
  "this.Button_13D4FC1E_310A_0017_41BA_DDA6D071C1BA"
 ],
 "scrollBarWidth": 10,
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "width": "100%",
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "25%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "25%",
 "borderSize": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "-Level 2-1"
 },
 "paddingTop": 0,
 "layout": "vertical",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_159EADDD_31FA_0014_41C8_8A5203EC627B",
 "left": "0%",
 "backgroundOpacity": 0,
 "children": [
  "this.Button_15A15DDC_31FA_0014_41A4_CE4305FEC7D1",
  "this.Container_15A14DDC_31FA_0014_41BE_C93192DD207E",
  "this.Container_15A16DDC_31FA_0014_4199_0FBF7553300D",
  "this.Button_15A10DDC_31FA_0014_4185_021C898E177D",
  "this.Button_15A12DDC_31FA_0014_416B_ED845741AE5F",
  "this.Button_15A13DDC_31FA_0014_41C5_41AE80876834",
  "this.Button_159EDDDC_31FA_0014_419A_61C18E43FE01",
  "this.Button_159ECDDC_31FA_0014_41B9_2D5AB1021813",
  "this.Button_159EFDDC_31FA_0014_41C6_9CF7032F84E0"
 ],
 "scrollBarWidth": 10,
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "width": "100%",
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "25%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "25%",
 "borderSize": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "-Level 2-2"
 },
 "paddingTop": 0,
 "layout": "vertical",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_17569D7D_31FA_0015_41C4_CBC688763A8D",
 "left": "0%",
 "backgroundOpacity": 0,
 "children": [
  "this.Button_1757CD7D_31FA_0015_4143_A9E37B16A50B",
  "this.Container_17579D7D_31FA_0015_41A1_D2B94269F28D",
  "this.Container_17578D7D_31FA_0015_41BE_353D3005648A",
  "this.Button_1757AD7D_31FA_0015_41C7_FB79F56FA149",
  "this.Button_17565D7D_31FA_0015_4193_78BBCB2DC70F",
  "this.Button_17564D7D_31FA_0015_41B8_A9191CD56C52"
 ],
 "scrollBarWidth": 10,
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "width": "100%",
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "25%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "25%",
 "borderSize": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "-Level 2-3"
 },
 "paddingTop": 0,
 "layout": "vertical",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_1758A215_31FA_0014_41B6_9A4A5384548B",
 "left": "0%",
 "backgroundOpacity": 0,
 "children": [
  "this.Button_175A5214_31FA_0014_4198_930DF49BADD9",
  "this.Container_175A4215_31FA_0014_41B2_5B8676CC3F2F",
  "this.Container_1759B215_31FA_0014_41C0_84C99CBD5517",
  "this.Button_1759A215_31FA_0014_41C7_F6B1044E5BB3",
  "this.Button_17598215_31FA_0014_41AC_1166AB319171",
  "this.Button_1759F215_31FA_0014_41BD_BBFA5FB0D882",
  "this.Button_BE105C08_8FEC_9390_41C0_1DC3C558D2E6"
 ],
 "scrollBarWidth": 10,
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "width": "100%",
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "25%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "25%",
 "borderSize": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "-Level 2-4"
 },
 "paddingTop": 0,
 "layout": "vertical",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_17EBA2B7_3106_0014_41A9_D6C96D0633AE",
 "left": "0%",
 "backgroundOpacity": 0,
 "children": [
  "this.Button_17EA82B7_3106_0014_41C2_C9B0D9E6F22C",
  "this.Container_17EA92B7_3106_0014_41A6_2B88DF32BBA7",
  "this.Container_17EAA2B7_3106_0014_41B0_ACBB1485A79E",
  "this.Button_17EAB2B7_3106_0014_41A7_209417AD3E9A",
  "this.Button_17EAD2B7_3106_0014_41C0_0B5453B4841D",
  "this.Button_17EAE2B7_3106_0014_41C7_DB7FC43AAEE0",
  "this.Button_17EB02B7_3106_0014_41AF_05D9AC36B189"
 ],
 "scrollBarWidth": 10,
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "width": "100%",
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "25%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "25%",
 "borderSize": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "-Level 2-5"
 },
 "paddingTop": 0,
 "layout": "vertical",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_168D8311_3106_01EC_41B0_F2D40886AB88",
 "left": "0%",
 "backgroundOpacity": 0,
 "children": [
  "this.Button_168CA310_3106_01EC_41C7_72CE0522951A",
  "this.Container_168C8310_3106_01EC_4187_B16F315A4A23",
  "this.Container_168D7310_3106_01EC_41BE_5FCBD9E27BE4",
  "this.Button_168D6310_3106_01EC_41B8_A0B6BE627547",
  "this.Button_168D5310_3106_01EC_41B5_96D9387401B8",
  "this.Button_168D3310_3106_01EC_41AC_5D524E4677A5",
  "this.Button_168D2310_3106_01EC_41B8_9D7D1B2B55FA",
  "this.Button_168D0310_3106_01EC_41A1_FA8FC42E6FF3",
  "this.Button_168DE310_3106_01EC_4192_6A9F468A0ADE"
 ],
 "scrollBarWidth": 10,
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "width": "100%",
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "top": "25%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "25%",
 "borderSize": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 0,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "-Level 2-6"
 },
 "paddingTop": 0,
 "layout": "vertical",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "HTMLText_062AD830_1140_E215_41B0_321699661E7F",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 20,
 "shadow": false,
 "propagateClick": false,
 "paddingRight": 10,
 "scrollBarColor": "#04A3E1",
 "scrollBarOpacity": 0.5,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "HTMLText",
 "scrollBarMargin": 2,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:8.25vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:4.78vh;font-family:'Oswald';\"><B><I>LOREM IPSUM</I></B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:4.78vh;font-family:'Oswald';\"><B><I>DOLOR SIT AMET</I></B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:2.32vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:2.32vh;font-family:'Oswald';\"><B>CONSECTETUR ADIPISCING ELIT. MORBI BIBENDUM PHARETRA LOREM, ACCUMSAN SAN NULLA.</B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.16vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\">Mauris aliquet neque quis libero consequat vestibulum. Donec lacinia consequat dolor viverra sagittis. Praesent consequat porttitor risus, eu condimentum nunc. Proin et velit ac sapien luctus efficitur egestas ac augue. Nunc dictum, augue eget eleifend interdum, quam libero imperdiet lectus, vel scelerisque turpis lectus vel ligula. Duis a porta sem. Maecenas sollicitudin nunc id risus fringilla, a pharetra orci iaculis. Aliquam turpis ligula, tincidunt sit amet consequat ac, imperdiet non dolor.</SPAN></DIV><p STYLE=\"margin:0; line-height:1.16vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\">Integer gravida dui quis euismod placerat. Maecenas quis accumsan ipsum. Aliquam gravida velit at dolor mollis, quis luctus mauris vulputate. Proin condimentum id nunc sed sollicitudin.</SPAN></DIV><p STYLE=\"margin:0; line-height:2.32vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:2.32vh;font-family:'Oswald';\"><B><I>DONEC FEUGIAT:</I></B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.74vh;\"> </SPAN>\u2022 Nisl nec mi sollicitudin facilisis </SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"> \u2022 Nam sed faucibus est.</SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"> \u2022 Ut eget lorem sed leo.</SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"> \u2022 Sollicitudin tempor sit amet non urna. </SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"> \u2022 Aliquam feugiat mauris sit amet.</SPAN></DIV><p STYLE=\"margin:0; line-height:2.32vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:2.32vh;font-family:'Oswald';\"><B><I>LOREM IPSUM:</I></B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:2.75vh;font-family:'Oswald';\"><B>$150,000</B></SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText"
 },
 "paddingLeft": 10,
 "paddingTop": 0,
 "height": "100%"
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "minHeight": 1,
 "id": "Button_062AF830_1140_E215_418D_D2FC11B12C47",
 "backgroundOpacity": 0.7,
 "width": 180,
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "paddingBottom": 0,
 "borderRadius": 50,
 "minWidth": 1,
 "rollOverBackgroundOpacity": 1,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "propagateClick": false,
 "fontWeight": "bold",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0
 ],
 "pressedBackgroundOpacity": 1,
 "height": 50,
 "borderSize": 0,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "mode": "push",
 "fontSize": "2.39vh",
 "class": "Button",
 "label": "LOREM IPSUM",
 "horizontalAlign": "center",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "backgroundColor": [
  "#04A3E1"
 ],
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "paddingLeft": 0,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "id": "HTMLText_1E18123C_57F1_802D_41D2_B0CD0D6533F4",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": false,
 "paddingRight": 0,
 "scrollBarColor": "#04A3E1",
 "scrollBarOpacity": 0,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "HTMLText",
 "scrollBarMargin": 2,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:8.25vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:4.78vh;font-family:'Oswald';\"><B><I>LOREM IPSUM</I></B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:4.78vh;font-family:'Oswald';\"><B><I>DOLOR SIT AMET</I></B></SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText18899"
 },
 "paddingLeft": 0,
 "paddingTop": 0,
 "height": "46%"
},
{
 "minHeight": 1,
 "height": "75%",
 "id": "Container_1E18623C_57F1_802D_41D5_C4D10C61A206",
 "backgroundOpacity": 0.3,
 "children": [
  "this.Image_1E18723C_57F1_802D_41C5_8325536874A5",
  "this.HTMLText_1E18423C_57F1_802D_41C4_458DB7F892AC"
 ],
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "- content"
 },
 "paddingTop": 0,
 "layout": "horizontal",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_208C289A_3033_51B4_41BC_C3F8D8B8F86D",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_0AEB5577_2D08_CE7B_41B6_192923248F4E",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "Main Building >",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, false, 0, null, null, false); this.setComponentVisibility(this.Container_2A2CB53C_310E_0014_41C3_AB834B10253B, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button Tour Info"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_106C4A62_2D09_C594_41C0_0D00619DF541",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_0399826A_2D79_4594_41BA_934A50D0E6B4",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "Educational Avenues >",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, false, 0, null, null, false); this.setComponentVisibility(this.Container_159EADDD_31FA_0014_41C8_8A5203EC627B, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button Photoalbum"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_15283BED_2D08_DA6F_41C5_5635F0C6DB03",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_0A054365_2D09_CB9F_4145_8C365B373D19",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "Sports Facilities >",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 23,
 "click": "this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, false, 0, null, null, false); this.setComponentVisibility(this.Container_17569D7D_31FA_0015_41C4_CBC688763A8D, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button Panorama List"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_152401E8_2D0B_4694_41C5_9141C985F9C3",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_0B73474A_2D18_CB95_41B5_180037BA80BC",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedLabel": "Inserdt Text",
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "Offices >",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, false, 0, null, null, false); this.setComponentVisibility(this.Container_1758A215_31FA_0014_41B6_9A4A5384548B, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button Location"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_1BA343A6_2D0B_4A9D_41A8_3A02573B3B89",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_1D2C4FDF_2D7F_BAAB_4198_FBD1E9E469FF",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "Exterior >",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, false, 0, null, null, false); this.setComponentVisibility(this.Container_17EBA2B7_3106_0014_41A9_D6C96D0633AE, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button Floorplan"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_146FF082_2D09_C695_41C4_13DE74CDAF5E",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_1D0C50DE_2D07_C6AD_41C1_CF4547A6CFAB",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "Aerial Views >",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, false, 0, null, null, false); this.setComponentVisibility(this.Container_168D8311_3106_01EC_41B0_F2D40886AB88, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "visible": false,
 "data": {
  "name": "Button Contact"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_207ECEAD_3035_51EC_41A3_EE49910C654D",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_193B8A52_2D1B_C5B5_41C3_F44FF520A3F0",
 "backgroundOpacity": 1,
 "width": 40,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "visible",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0
 ],
 "height": 2,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#5CA1DE"
 ],
 "contentOpaque": false,
 "data": {
  "name": "blue line"
 },
 "paddingTop": 0,
 "layout": "horizontal",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "HTMLText_29DD1615_3597_79DF_41C4_7593739E5260",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": true,
 "paddingRight": 0,
 "scrollBarColor": "#000000",
 "height": 78,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "HTMLText",
 "scrollBarMargin": 2,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-size:14px;font-family:'Oswald Regular';\"><I>Company Name</I></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-size:14px;font-family:'Oswald Regular';\"><I>www.loremipsum.com</I></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-size:14px;font-family:'Oswald Regular';\"><I>info@loremipsum.com</I></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-size:14px;font-family:'Oswald Regular';\"><I>Tlf.: +11 111 111 111</I></SPAN></SPAN></DIV></div>",
 "visible": false,
 "data": {
  "name": "HTMLText47602"
 },
 "paddingTop": 0,
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_2B9EE463_3593_BA7B_4195_8E8F4568BB13",
 "backgroundOpacity": 0,
 "children": [
  "this.IconButton_2B90E40F_3593_B9CB_41B4_408768336038",
  "this.IconButton_2B90C410_3593_B9D5_41AB_13AB96397D83",
  "this.IconButton_2B90A410_3593_B9D5_41B7_0B5CCA80EF0F",
  "this.IconButton_EED5213F_E3B9_7A7D_41D8_1B642C004521"
 ],
 "scrollBarWidth": 10,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "visible",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "bottom",
 "paddingRight": 0,
 "scrollBarColor": "#000000",
 "height": 56,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 7,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "-Container Icons 1"
 },
 "paddingTop": 0,
 "layout": "horizontal",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_283049D5_35F3_AA5F_419D_20B6A59ABCA6",
 "backgroundOpacity": 0,
 "children": [
  "this.IconButton_2B371BEA_35AF_6E75_41C9_D7DBED7ABF6F"
 ],
 "scrollBarWidth": 10,
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "visible",
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 0,
 "scrollBarColor": "#000000",
 "height": 44,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 7,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "-Container Icons 2"
 },
 "paddingTop": 0,
 "layout": "horizontal",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_2A2DA53B_310E_001C_41C7_8885E712C50B",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 30,
 "iconWidth": 30,
 "rollOverFontFamily": "Oswald",
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "rollOverFontSize": 18,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "rollOverIconURL": "skin/Button_2A2DA53B_310E_001C_41C7_8885E712C50B_rollover.png",
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "BACK",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_2A2CB53C_310E_0014_41C3_AB834B10253B, false, 0, null, null, false); this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_2A2DA53B_310E_001C_41C7_8885E712C50B.png",
 "data": {
  "name": "Button <BACK"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 5,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_2A2DB53B_310E_001C_41BA_0206228E495C",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_1303E3BB_3106_001D_41C8_60D6F4D70B2F",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "scrollBarColor": "#000000",
 "height": 8,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line separator"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 15,
 "minHeight": 1,
 "id": "Button_2A2D853B_310E_001C_41C4_1C2E2BAFC35D",
 "rollOverShadow": false,
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Main Lobby",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 2)",
 "fontColor": "#FFFFFF",
 "rollOverShadowBlurRadius": 18,
 "data": {
  "name": "Button text 1"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_2A2DE53B_310E_001C_41BB_C7AB6950A4DD",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Centre Lobby",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 23,
 "click": "this.mainPlayList.set('selectedIndex', 6)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 2"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_2A2C253B_310E_001C_41B6_D3A7F4F68C3E",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedLabel": "Reception",
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Auditorium",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 7)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 3"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_2A2C053B_310E_001C_41A2_583DE489828C",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Library",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 18)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 4"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_2A2C753B_310E_001C_41C4_B649CCC20E3D",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Law Firm",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 19)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 5"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_2A2C553C_310E_0014_41C4_86393D0ADCC7",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Aerial View",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 0)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 6"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_15EF2665_3106_0035_41AE_9BACA1A48D02",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "verticalAlign": "middle",
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minWidth": 1,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Court Room",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "fontColor": "#FFFFFF",
 "visible": false,
 "data": {
  "name": "Button text 7"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_15F5A318_3106_001C_41C5_9AA2EF2184CF",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Terrace",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_22BB12F4_3075_D173_4184_EC3BC4955417, true, 0, null, null, false); this.setComponentVisibility(this.Container_21627DB7_302D_53FD_41B2_58A68D7DB3D4, true, 0, null, null, false); this.setComponentVisibility(this.Container_2FBFE191_3AA1_A2D1_4144_E7F6523C83CD, false, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "visible": false,
 "data": {
  "name": "Button text 8"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_1203FDB8_3106_001C_41B6_C9BE8EDD0DA9",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Garden",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_22BB12F4_3075_D173_4184_EC3BC4955417, true, 0, null, null, false); this.setComponentVisibility(this.Container_21627DB7_302D_53FD_41B2_58A68D7DB3D4, true, 0, null, null, false); this.setComponentVisibility(this.Container_2FBFE191_3AA1_A2D1_4144_E7F6523C83CD, false, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "visible": false,
 "data": {
  "name": "Button text 9"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 0,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_13D4FC1E_310A_0017_41BA_DDA6D071C1BA",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Lorem Ipsum",
 "horizontalAlign": "left",
 "width": "100%",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_22BB12F4_3075_D173_4184_EC3BC4955417, true, 0, null, null, false); this.setComponentVisibility(this.Container_21627DB7_302D_53FD_41B2_58A68D7DB3D4, true, 0, null, null, false); this.setComponentVisibility(this.Container_2FBFE191_3AA1_A2D1_4144_E7F6523C83CD, false, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "visible": false,
 "data": {
  "name": "Button text 10"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 0,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_15A15DDC_31FA_0014_41A4_CE4305FEC7D1",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 30,
 "iconWidth": 30,
 "rollOverFontFamily": "Oswald",
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "rollOverFontSize": 18,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "rollOverIconURL": "skin/Button_15A15DDC_31FA_0014_41A4_CE4305FEC7D1_rollover.png",
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "BACK",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_159EADDD_31FA_0014_41C8_8A5203EC627B, false, 0, null, null, false); this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_15A15DDC_31FA_0014_41A4_CE4305FEC7D1.png",
 "data": {
  "name": "Button <BACK"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 5,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_15A14DDC_31FA_0014_41BE_C93192DD207E",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_15A16DDC_31FA_0014_4199_0FBF7553300D",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "scrollBarColor": "#000000",
 "height": 8,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line separator"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 15,
 "minHeight": 1,
 "id": "Button_15A10DDC_31FA_0014_4185_021C898E177D",
 "rollOverShadow": false,
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Lecture Hall",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 12)",
 "fontColor": "#FFFFFF",
 "rollOverShadowBlurRadius": 18,
 "data": {
  "name": "Button text 1"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_15A12DDC_31FA_0014_416B_ED845741AE5F",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedLabel": "Lorem Ipsum",
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Court Room",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 21)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 3"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_15A13DDC_31FA_0014_41C5_41AE80876834",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Class Room (GF)",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 23,
 "click": "this.mainPlayList.set('selectedIndex', 15)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 2"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_159EDDDC_31FA_0014_419A_61C18E43FE01",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Class Room (1st Floor)",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 22)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 4"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_159ECDDC_31FA_0014_41B9_2D5AB1021813",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Library",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 18)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 5"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_159EFDDC_31FA_0014_41C6_9CF7032F84E0",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Law Firm",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 19)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 6"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_1757CD7D_31FA_0015_4143_A9E37B16A50B",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 30,
 "iconWidth": 30,
 "rollOverFontFamily": "Oswald",
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "rollOverFontSize": 18,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "rollOverIconURL": "skin/Button_1757CD7D_31FA_0015_4143_A9E37B16A50B_rollover.png",
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "BACK",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_17569D7D_31FA_0015_41C4_CBC688763A8D, false, 0, null, null, false); this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_1757CD7D_31FA_0015_4143_A9E37B16A50B.png",
 "data": {
  "name": "Button <BACK"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 5,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_17579D7D_31FA_0015_41A1_D2B94269F28D",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_17578D7D_31FA_0015_41BE_353D3005648A",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "scrollBarColor": "#000000",
 "height": 8,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line separator"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 15,
 "minHeight": 1,
 "id": "Button_1757AD7D_31FA_0015_41C7_FB79F56FA149",
 "rollOverShadow": false,
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Basketball Court",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 0)",
 "fontColor": "#FFFFFF",
 "rollOverShadowBlurRadius": 18,
 "data": {
  "name": "Button text 1"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_17565D7D_31FA_0015_4193_78BBCB2DC70F",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Entertainment Zone",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 23,
 "click": "this.mainPlayList.set('selectedIndex', 8)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 2"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_17564D7D_31FA_0015_41B8_A9191CD56C52",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "verticalAlign": "middle",
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minWidth": 1,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedLabel": "Lorem Ipsum",
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Gym",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "fontColor": "#FFFFFF",
 "visible": false,
 "data": {
  "name": "Button text 3"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_175A5214_31FA_0014_4198_930DF49BADD9",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 30,
 "iconWidth": 30,
 "rollOverFontFamily": "Oswald",
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "rollOverFontSize": 18,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "rollOverIconURL": "skin/Button_175A5214_31FA_0014_4198_930DF49BADD9_rollover.png",
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "BACK",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_1758A215_31FA_0014_41B6_9A4A5384548B, false, 0, null, null, false); this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_175A5214_31FA_0014_4198_930DF49BADD9.png",
 "data": {
  "name": "Button <BACK"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 5,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_175A4215_31FA_0014_41B2_5B8676CC3F2F",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_1759B215_31FA_0014_41C0_84C99CBD5517",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "scrollBarColor": "#000000",
 "height": 8,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line separator"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 15,
 "minHeight": 1,
 "id": "Button_1759A215_31FA_0014_41C7_F6B1044E5BB3",
 "rollOverShadow": false,
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Student Centre",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 14)",
 "fontColor": "#FFFFFF",
 "rollOverShadowBlurRadius": 18,
 "data": {
  "name": "Button text 1"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_17598215_31FA_0014_41AC_1166AB319171",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Admin Office",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 23,
 "click": "this.mainPlayList.set('selectedIndex', 4)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 2"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_1759F215_31FA_0014_41BD_BBFA5FB0D882",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedLabel": "Lorem Ipsum",
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Execuitive Office",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 9)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 3"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_BE105C08_8FEC_9390_41C0_1DC3C558D2E6",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedLabel": "Lorem Ipsum",
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Waiting Area",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 3)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 3"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_17EA82B7_3106_0014_41C2_C9B0D9E6F22C",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 30,
 "iconWidth": 30,
 "rollOverFontFamily": "Oswald",
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "rollOverFontSize": 18,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "rollOverIconURL": "skin/Button_17EA82B7_3106_0014_41C2_C9B0D9E6F22C_rollover.png",
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "BACK",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_17EBA2B7_3106_0014_41A9_D6C96D0633AE, false, 0, null, null, false); this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_17EA82B7_3106_0014_41C2_C9B0D9E6F22C.png",
 "data": {
  "name": "Button <BACK"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 5,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_17EA92B7_3106_0014_41A6_2B88DF32BBA7",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_17EAA2B7_3106_0014_41B0_ACBB1485A79E",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "scrollBarColor": "#000000",
 "height": 8,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line separator"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 15,
 "minHeight": 1,
 "id": "Button_17EAB2B7_3106_0014_41A7_209417AD3E9A",
 "rollOverShadow": false,
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Aerial View",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.mainPlayList.set('selectedIndex', 0)",
 "fontColor": "#FFFFFF",
 "rollOverShadowBlurRadius": 18,
 "data": {
  "name": "Button text 1"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_17EAD2B7_3106_0014_41C0_0B5453B4841D",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Entry Gate",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 23,
 "click": "this.mainPlayList.set('selectedIndex', 1)",
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 2"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_17EAE2B7_3106_0014_41C7_DB7FC43AAEE0",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "verticalAlign": "middle",
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minWidth": 1,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedLabel": "Lorem Ipsum",
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Court Room",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "fontColor": "#FFFFFF",
 "visible": false,
 "data": {
  "name": "Button text 3"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_17EB02B7_3106_0014_41AF_05D9AC36B189",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "verticalAlign": "middle",
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minWidth": 1,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Computer Lab",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "fontColor": "#FFFFFF",
 "visible": false,
 "data": {
  "name": "Button text 4"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_168CA310_3106_01EC_41C7_72CE0522951A",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 30,
 "iconWidth": 30,
 "rollOverFontFamily": "Oswald",
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "rollOverFontSize": 18,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "rollOverIconURL": "skin/Button_168CA310_3106_01EC_41C7_72CE0522951A_rollover.png",
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 50,
 "fontSize": 18,
 "class": "Button",
 "label": "BACK",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_168D8311_3106_01EC_41B0_F2D40886AB88, false, 0, null, null, false); this.setComponentVisibility(this.Container_0A898462_2D0B_4D94_41B3_BDB53B7688EE, true, 0, null, null, false)",
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_168CA310_3106_01EC_41C7_72CE0522951A.png",
 "data": {
  "name": "Button <BACK"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 5,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "scrollBarOpacity": 0.5,
 "id": "Container_168C8310_3106_01EC_4187_B16F315A4A23",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "Container_168D7310_3106_01EC_41BE_5FCBD9E27BE4",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "overflow": "scroll",
 "shadow": false,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "scrollBarColor": "#000000",
 "height": 8,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "Container",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "data": {
  "name": "line separator"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 15,
 "minHeight": 1,
 "id": "Button_168D6310_3106_01EC_41B8_A0B6BE627547",
 "rollOverShadow": false,
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "verticalAlign": "middle",
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minWidth": 1,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Main Aerial View",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "fontColor": "#FFFFFF",
 "rollOverShadowBlurRadius": 18,
 "data": {
  "name": "Button text 1"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_168D5310_3106_01EC_41B5_96D9387401B8",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "verticalAlign": "middle",
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minWidth": 1,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Main Building",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 23,
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 2"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_168D3310_3106_01EC_41AC_5D524E4677A5",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "verticalAlign": "middle",
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minWidth": 1,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedLabel": "Lorem Ipsum",
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Mosque",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 3"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_168D2310_3106_01EC_41B8_9D7D1B2B55FA",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "verticalAlign": "middle",
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minWidth": 1,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Cafeteria",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 4"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_168D0310_3106_01EC_41A1_FA8FC42E6FF3",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "verticalAlign": "middle",
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minWidth": 1,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Hostels",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 5"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "layout": "horizontal",
 "fontFamily": "Oswald",
 "shadowBlurRadius": 6,
 "minHeight": 1,
 "id": "Button_168DE310_3106_01EC_4192_6A9F468A0ADE",
 "backgroundOpacity": 0,
 "fontWeight": "normal",
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "verticalAlign": "middle",
 "paddingBottom": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minWidth": 1,
 "iconWidth": 32,
 "shadow": false,
 "borderColor": "#000000",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "propagateClick": true,
 "pressedBackgroundOpacity": 1,
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "borderSize": 0,
 "mode": "push",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "height": 36,
 "fontSize": 18,
 "class": "Button",
 "label": "Courtyard",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "fontColor": "#FFFFFF",
 "data": {
  "name": "Button text 6"
 },
 "fontStyle": "italic",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingLeft": 10,
 "shadowSpread": 1
},
{
 "minHeight": 1,
 "height": "100%",
 "id": "Image_1E18723C_57F1_802D_41C5_8325536874A5",
 "width": "25%",
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "url": "skin/Image_1E18723C_57F1_802D_41C5_8325536874A5.jpg",
 "paddingBottom": 0,
 "shadow": false,
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingRight": 0,
 "borderSize": 0,
 "horizontalAlign": "left",
 "class": "Image",
 "maxHeight": 200,
 "data": {
  "name": "agent photo"
 },
 "paddingLeft": 0,
 "paddingTop": 0,
 "maxWidth": 200,
 "scaleMode": "fit_inside"
},
{
 "minHeight": 1,
 "id": "HTMLText_1E18423C_57F1_802D_41C4_458DB7F892AC",
 "backgroundOpacity": 0,
 "width": "75%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 10,
 "shadow": false,
 "propagateClick": false,
 "paddingRight": 10,
 "scrollBarColor": "#04A3E1",
 "scrollBarOpacity": 0.5,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "class": "HTMLText",
 "scrollBarMargin": 2,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:2.32vh;font-family:'Oswald';\"><B><I>JOHN DOE</I></B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:2.32vh;font-family:'Oswald';\"><I>Licensed Real Estate Salesperson</I></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.74vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#999999;font-size:1.74vh;font-family:'Oswald';\"><I>Tlf.: +11 111 111 111</I></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#999999;font-size:1.74vh;font-family:'Oswald';\"><I>jhondoe@realestate.com</I></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#999999;font-size:1.74vh;font-family:'Oswald';\"><I>www.loremipsum.com</I></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.16vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:1.16vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-size:1.16vh;font-family:Arial, Helvetica, sans-serif;\">Mauris aliquet neque quis libero consequat vestibulum. Donec lacinia consequat dolor viverra sagittis. Praesent consequat porttitor risus, eu condimentum nunc. Proin et velit ac sapien luctus efficitur egestas ac augue. Nunc dictum, augue eget eleifend interdum, quam libero imperdiet lectus, vel scelerisque turpis lectus vel ligula. Duis a porta sem. Maecenas sollicitudin nunc id risus fringilla, a pharetra orci iaculis. Aliquam turpis ligula, tincidunt sit amet consequat ac, imperdiet non dolor.</SPAN></DIV></div>",
 "data": {
  "name": "HTMLText19460"
 },
 "paddingLeft": 10,
 "paddingTop": 0,
 "height": "100%"
},
{
 "minHeight": 1,
 "id": "IconButton_2B90E40F_3593_B9CB_41B4_408768336038",
 "backgroundOpacity": 0,
 "width": 44,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "transparencyActive": true,
 "shadow": false,
 "propagateClick": false,
 "iconURL": "skin/IconButton_2B90E40F_3593_B9CB_41B4_408768336038.png",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_2B90E40F_3593_B9CB_41B4_408768336038_rollover.png",
 "mode": "push",
 "height": 44,
 "class": "IconButton",
 "click": "this.openLink('http://www.bsolpk.org', '_blank')",
 "horizontalAlign": "center",
 "maxHeight": 101,
 "data": {
  "name": "IconButton Info"
 },
 "paddingTop": 0,
 "maxWidth": 101,
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "IconButton_2B90C410_3593_B9D5_41AB_13AB96397D83",
 "backgroundOpacity": 0,
 "width": 44,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "transparencyActive": false,
 "shadow": false,
 "propagateClick": false,
 "iconURL": "skin/IconButton_2B90C410_3593_B9D5_41AB_13AB96397D83.png",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_2B90C410_3593_B9D5_41AB_13AB96397D83_rollover.png",
 "mode": "push",
 "height": 44,
 "class": "IconButton",
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, true, 0, null, null, false)",
 "horizontalAlign": "center",
 "maxHeight": 101,
 "data": {
  "name": "IconButton Thumblist"
 },
 "paddingTop": 0,
 "maxWidth": 101,
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "IconButton_2B90A410_3593_B9D5_41B7_0B5CCA80EF0F",
 "backgroundOpacity": 0,
 "width": 44,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "transparencyActive": false,
 "shadow": false,
 "propagateClick": false,
 "iconURL": "skin/IconButton_2B90A410_3593_B9D5_41B7_0B5CCA80EF0F.png",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_2B90A410_3593_B9D5_41B7_0B5CCA80EF0F_rollover.png",
 "mode": "push",
 "height": 44,
 "class": "IconButton",
 "click": "this.openLink('https://maps.app.goo.gl/ECd6kfi6jfCvoWhx6', '_blank')",
 "horizontalAlign": "center",
 "maxHeight": 101,
 "data": {
  "name": "IconButton Location"
 },
 "paddingTop": 0,
 "maxWidth": 101,
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "IconButton_EED5213F_E3B9_7A7D_41D8_1B642C004521",
 "backgroundOpacity": 0,
 "width": 51.6,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "transparencyActive": true,
 "shadow": false,
 "propagateClick": true,
 "iconURL": "skin/IconButton_EED5213F_E3B9_7A7D_41D8_1B642C004521.png",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "borderSize": 0,
 "rollOverIconURL": "skin/IconButton_EED5213F_E3B9_7A7D_41D8_1B642C004521_rollover.png",
 "mode": "push",
 "height": 45.6,
 "class": "IconButton",
 "click": "this.openLink('https://www.facebook.com/swbil', '_blank')",
 "horizontalAlign": "center",
 "maxHeight": 58,
 "data": {
  "name": "IconButton FB"
 },
 "paddingTop": 0,
 "maxWidth": 58,
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "minHeight": 1,
 "id": "IconButton_2B371BEA_35AF_6E75_41C9_D7DBED7ABF6F",
 "backgroundOpacity": 0,
 "width": 50,
 "borderRadius": 0,
 "minWidth": 1,
 "paddingBottom": 0,
 "transparencyActive": false,
 "shadow": false,
 "propagateClick": false,
 "iconURL": "skin/IconButton_2B371BEA_35AF_6E75_41C9_D7DBED7ABF6F.png",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "borderSize": 0,
 "mode": "push",
 "height": 50,
 "class": "IconButton",
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2B371BEA_35AF_6E75_41C9_D7DBED7ABF6F_pressed.png",
 "maxHeight": 101,
 "visible": false,
 "data": {
  "name": "IconButton --"
 },
 "paddingTop": 0,
 "maxWidth": 101,
 "cursor": "hand",
 "paddingLeft": 0
}],
 "borderSize": 0,
 "mobileMipmappingEnabled": false,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "class": "Player",
 "horizontalAlign": "left",
 "gap": 10,
 "scrollBarMargin": 2,
 "mouseWheelEnabled": true,
 "buttonToggleFullscreen": "this.IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0",
 "scripts": {
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "unregisterKey": function(key){  delete window[key]; },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "existsKey": function(key){  return key in window; },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "registerKey": function(key, value){  window[key] = value; },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "getKey": function(key){  return window[key]; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); }
 },
 "contentOpaque": false,
 "defaultVRPointer": "laser",
 "data": {
  "name": "Player468"
 },
 "paddingTop": 0,
 "layout": "absolute",
 "scrollBarOpacity": 0.5,
 "paddingLeft": 0
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
