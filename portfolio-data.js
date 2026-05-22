const westCoastPhotoBase = "assets/photos/west-coast-2026";

function makeWestCoastPhotos(folder, files, sectionTitle) {
  return files.map((file, index) => ({
    src: `${westCoastPhotoBase}/${folder}/${file}.jpg`,
    alt: `${sectionTitle} photo ${index + 1}`,
    caption: `${sectionTitle} · ${String(index + 1).padStart(2, "0")}`,
  }));
}

window.photoAlbums = [
  {
    id: "west-coast-road-trip-2026",
    title: "美西自驾之旅",
    date: "2026-05-03",
    dateRange: "2026.5.3 - 5.17",
    location: "California · Arizona",
    coverSrc: `${westCoastPhotoBase}/sf/dscf0808.jpg`,
    coverAlt: "旧金山蓝调时刻，海湾大桥和 Ferry Building",
    text: "这组照片按实际整理好的地点文件夹展开，从旧金山、优胜美地到一号公路，再到洛杉矶、大峡谷、马蹄湾和羚羊谷。",
    route: [
      "San Francisco",
      "Yosemite",
      "Monterey",
      "Highway 1",
      "Los Angeles",
      "Grand Canyon",
      "Horseshoe Bend + Antelope Canyon",
    ],
    sections: [
      {
        label: "SF",
        title: "San Francisco",
        location: "San Francisco",
        summary: "蓝调海湾、城市天际线和街区细节，是这趟旅程的开场。",
        places: ["Ferry Building", "Bay Bridge", "Golden Gate", "City Walk"],
        photos: makeWestCoastPhotos(
          "sf",
          [
            "dscf0808",
            "dscf0809",
            "dscf0829",
            "dscf0831",
            "dscf0842",
            "dscf0850",
            "dscf0851",
            "dscf0853",
            "dscf0861",
            "dscf0863",
            "dscf0866",
          ],
          "San Francisco"
        ),
      },
      {
        label: "YOS",
        title: "Yosemite",
        location: "Yosemite National Park",
        summary: "山谷、瀑布、岩壁和公路，是从城市进入自然尺度的第一段。",
        places: ["Tunnel View", "Bridalveil Fall", "El Capitan", "Valley View"],
        photos: makeWestCoastPhotos(
          "yosemite",
          [
            "dscf0922",
            "dscf0929",
            "dscf0937",
            "dscf0964",
            "dscf0965",
            "dscf0967",
            "dscf0972",
            "dscf0973",
            "dscf0978",
            "dscf0986",
          ],
          "Yosemite"
        ),
      },
      {
        label: "MTY",
        title: "Monterey",
        location: "Monterey",
        summary: "海岸、街区和蒙特雷一带的停留照片，节奏比国家公园更松。",
        places: ["Monterey", "Carmel", "Coastline"],
        photos: makeWestCoastPhotos(
          "monterey",
          [
            "dscf0990",
            "dscf0992",
            "dscf0998",
            "dscf1000",
            "dscf1002",
            "dscf1005",
            "dscf1006",
            "dscf1008",
          ],
          "Monterey"
        ),
      },
      {
        label: "HWY 1",
        title: "Highway 1",
        location: "California State Route 1",
        summary: "这组更像 road trip 本体：海雾、悬崖、公路和太平洋。",
        places: ["Highway 1", "Big Sur", "Coast Road"],
        photos: makeWestCoastPhotos(
          "highway-1",
          ["dscf1012", "dscf1020", "dscf1021", "dscf1023", "dscf1026"],
          "Highway 1"
        ),
      },
      {
        label: "LA",
        title: "Los Angeles",
        location: "Los Angeles",
        summary: "洛杉矶段更偏城市观察，包含街景、光线和旅程中段的生活感。",
        places: ["Los Angeles", "City Scenes"],
        photos: makeWestCoastPhotos(
          "la",
          ["dscf1029", "dscf1030", "dscf1031", "dscf1032", "dscf1048", "dscf1049"],
          "Los Angeles"
        ),
      },
      {
        label: "GC",
        title: "Grand Canyon",
        location: "Grand Canyon South Rim",
        summary: "大峡谷是整趟旅程里尺度最大的一组，重点是岩层、阴影和空间感。",
        places: ["South Rim", "Mather Point", "Rim Trail"],
        photos: makeWestCoastPhotos(
          "grand-canyon",
          [
            "dscf1053",
            "dscf1056",
            "dscf1061",
            "dscf1065",
            "dscf1066",
            "dscf1070",
            "dscf1071",
            "dscf1072",
            "dscf1073",
            "dscf1093",
            "dscf1102",
            "dscf1112",
            "dscf1122",
          ],
          "Grand Canyon"
        ),
      },
      {
        label: "PAGE",
        title: "Horseshoe Bend + Antelope Canyon",
        location: "Page",
        summary: "马蹄湾和羚羊谷放在一组，照片重点从广阔地形切到峡谷里的纹理和光。",
        places: ["Horseshoe Bend", "Antelope Canyon", "Page"],
        photos: makeWestCoastPhotos(
          "antelope-horseshoe",
          [
            "dscf1142",
            "dscf1143",
            "dscf1144",
            "dscf1145",
            "dscf1146",
            "dscf1147",
            "dscf1151",
            "dscf1160",
            "dscf1169",
            "dscf1170",
            "dscf1171",
          ],
          "Horseshoe Bend + Antelope Canyon"
        ),
      },
    ],
  },
];
