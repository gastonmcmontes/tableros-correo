window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "24/12/2026 10:17 hs",
  "lastSyncMoment": "26/12/2026 14:33 hs",
  "lastUpdate": "24/12/2026 10:17 hs",
  "pureDayLabel": "Día Hábil Anterior (23/12/2026)",
  "monthLabel": "Mes en Curso Acumulado (Diciembre 2026)",
  "targets": {
    "sla_paqar": 95,
    "fv_paqar": 90,
    "sla_pas": 95,
    "fv_pas": 90,
    "sla_expreso": 95,
    "fv_expreso": 90
  },
  "regionalKpis": {
    "mes_anterior": {
      "periodName": "Mes en Curso",
      "periodCode": "mes_anterior",
      "periodDetail": "Acumulado Diciembre 2026",
      "totalVolume": 524133,
      "vencidos": 524133,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 524133,
        "paq_ar": 424672,
        "pas": 99461,
        "expreso": 25360
      },
      "sla_paqar": {
        "value": 94.99,
        "target": 95,
        "volume": 424672,
        "status": "warning",
        "delta": -0.01,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 96.59,
        "target": 95,
        "delta": 1.59,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 69.66,
        "target": 95,
        "volume": 25360,
        "status": "danger",
        "delta": -25.34
      },
      "fv_expreso": {
        "value": 84.57,
        "target": 90,
        "volume": 25360,
        "status": "danger",
        "delta": -5.43
      },
      "fv_paqar": {
        "value": 87.47,
        "target": 90,
        "volume": 169895,
        "status": "warning",
        "delta": -2.53
      },
      "sla_pas": {
        "value": 88.69,
        "target": 95,
        "volume": 99461,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 99461,
        "status": "danger",
        "delta": -26.06
      },
      "fv_pas_final": {
        "value": 68.27,
        "target": 95,
        "status": "danger",
        "delta": -26.73
      }
    },
    "dia_puro": {
      "periodName": "Día Hábil Anterior",
      "periodCode": "dia_puro",
      "periodDetail": "23/12/2026 (Última jornada cerrada)",
      "totalVolume": 32149,
      "vencidos": 32149,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 32149,
        "paq_ar": 26056,
        "pas": 6093,
        "expreso": 2201
      },
      "sla_paqar": {
        "value": 93.11,
        "target": 95,
        "volume": 26056,
        "status": "warning",
        "delta": -1.89,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 95.52,
        "target": 95,
        "delta": 0.52,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 67.01,
        "target": 95,
        "volume": 2201,
        "status": "danger",
        "delta": -27.99
      },
      "fv_expreso": {
        "value": 82.96,
        "target": 90,
        "volume": 2201,
        "status": "danger",
        "delta": -7.04
      },
      "fv_paqar": {
        "value": 87.29,
        "target": 90,
        "volume": 24295,
        "status": "warning",
        "delta": -2.71
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 6093,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 6093,
        "status": "danger",
        "delta": -25.92
      },
      "fv_pas_final": {
        "value": 50.69,
        "target": 95,
        "status": "danger",
        "delta": -44.31
      }
    }
  },
  "nodes": [
    {
      "id": "NODO_BHI",
      "code": "BHI",
      "name": "Bahía Blanca",
      "city": "Bahía Blanca",
      "mes_anterior": {
        "sla_paqar": {
          "value": 95.87,
          "target": 95,
          "delta": 0.87,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 95.15,
              "target": 95,
              "volume": 70078
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 96.02,
              "target": 95,
              "volume": 63766
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 96.46,
              "target": 95,
              "volume": 72144
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 92.29,
              "target": 95,
              "volume": 73579
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 94.68,
              "target": 95,
              "volume": 73822
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 97.51,
              "target": 95,
              "volume": 75598
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 96.74,
              "target": 95,
              "volume": 75600
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 97.24,
              "target": 95,
              "volume": 71195
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 95.3,
              "target": 95,
              "volume": 71429
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 95.96,
              "target": 95,
              "volume": 69386
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 97.06,
              "target": 95,
              "volume": 27532
            }
          ],
          "volume": 71039
        },
        "fv_paqar": {
          "value": 89.86,
          "target": 90,
          "delta": -0.14,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.25,
              "target": 90,
              "volume": 37082
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 80.66,
              "target": 90,
              "volume": 33693
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 79.92,
              "target": 90,
              "volume": 36729
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 80.98,
              "target": 90,
              "volume": 38732
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 80.99,
              "target": 90,
              "volume": 39589
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 83,
              "target": 90,
              "volume": 40424
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 82.3,
              "target": 90,
              "volume": 41181
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 84.91,
              "target": 90,
              "volume": 39838
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 86.9,
              "target": 90,
              "volume": 40363
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 89.34,
              "target": 90,
              "volume": 39188
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 90.63,
              "target": 90,
              "volume": 15248
            }
          ],
          "volume": 71039
        },
        "sla_pas": {
          "value": 80.62,
          "target": 95,
          "delta": -14.38,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 83.84,
              "target": 95,
              "volume": 13478
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 74.39,
              "target": 95,
              "volume": 27662
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 82.24,
              "target": 95,
              "volume": 29093
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 68.37,
              "target": 95,
              "volume": 27836
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 77.62,
              "target": 95,
              "volume": 37300
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 84.31,
              "target": 95,
              "volume": 24604
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 84.35,
              "target": 95,
              "volume": 23319
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 86.92,
              "target": 95,
              "volume": 27440
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 88.17,
              "target": 95,
              "volume": 22586
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 80.66,
              "target": 95,
              "volume": 5717
            }
          ],
          "volume": 15491
        },
        "fv_pas": {
          "value": 73.88,
          "target": 90,
          "delta": -16.12,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 62.04,
              "target": 90,
              "volume": 13478
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 60.22,
              "target": 90,
              "volume": 27662
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 57.81,
              "target": 90,
              "volume": 29093
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 56.7,
              "target": 90,
              "volume": 27836
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 56.16,
              "target": 90,
              "volume": 37300
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 56.69,
              "target": 90,
              "volume": 24604
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 58.52,
              "target": 90,
              "volume": 23319
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 58.87,
              "target": 90,
              "volume": 27440
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 63.78,
              "target": 90,
              "volume": 22586
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 66.49,
              "target": 90,
              "volume": 5717
            }
          ],
          "volume": 15491
        },
        "sla_expreso": {
          "value": 65.04,
          "target": 95,
          "volume": 3258,
          "status": "danger",
          "delta": -29.96
        },
        "fv_expreso": {
          "value": 86.67,
          "target": 90,
          "volume": 3258,
          "status": "danger",
          "delta": -3.33
        },
        "volume": 86530,
        "q": {
          "total": 86530,
          "paq_ar": 71039,
          "pas": 15491,
          "expreso": 3258
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.76,
          "target": 95,
          "delta": 0.76,
          "status": "ok",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96,
              "target": 95,
              "volume": 4805
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 97.21,
              "target": 95,
              "volume": 4010
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 96.09,
              "target": 95,
              "volume": 3916
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 94.76,
              "target": 95,
              "volume": 4563
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 95.6,
              "target": 95,
              "volume": 6885
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 95.51,
              "target": 95,
              "volume": 6576
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 95.08,
              "target": 95,
              "volume": 4955
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 95.59,
              "target": 95,
              "volume": 5530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 94.58,
              "target": 95,
              "volume": 5187
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 95.76,
              "target": 95,
              "volume": 4415
            }
          ],
          "volume": 4415
        },
        "fv_paqar": {
          "value": 90.09,
          "target": 90,
          "delta": 0.09,
          "status": "ok",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 90.67,
              "target": 90,
              "volume": 4805
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 91.06,
              "target": 90,
              "volume": 4010
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 90.3,
              "target": 90,
              "volume": 3916
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.12,
              "target": 90,
              "volume": 4563
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 90.79,
              "target": 90,
              "volume": 6885
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 88.02,
              "target": 90,
              "volume": 6576
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 89.56,
              "target": 90,
              "volume": 4955
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 86.61,
              "target": 90,
              "volume": 5530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 89.52,
              "target": 90,
              "volume": 5187
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 90.09,
              "target": 90,
              "volume": 4415
            }
          ],
          "volume": 4415
        },
        "sla_pas": {
          "value": 88.36,
          "target": 95,
          "delta": -6.64,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 75.58,
              "target": 95,
              "volume": 1041
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 71.35,
              "target": 95,
              "volume": 893
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 76.6,
              "target": 95,
              "volume": 560
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 75.01,
              "target": 95,
              "volume": 1097
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 81.8,
              "target": 95,
              "volume": 1161
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.83,
              "target": 95,
              "volume": 1165
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 71.04,
              "target": 95,
              "volume": 1049
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 75.5,
              "target": 95,
              "volume": 976
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 87.74,
              "target": 95,
              "volume": 1259
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 84.19,
              "target": 95,
              "volume": 1014
            }
          ],
          "volume": 1014
        },
        "fv_pas": {
          "value": 68.15,
          "target": 90,
          "delta": -21.85,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 81.4,
              "target": 90,
              "volume": 1041
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 69.64,
              "target": 90,
              "volume": 893
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 77.04,
              "target": 90,
              "volume": 560
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 80.14,
              "target": 90,
              "volume": 1097
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 82.27,
              "target": 90,
              "volume": 1161
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 71.1,
              "target": 90,
              "volume": 1165
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 76.83,
              "target": 90,
              "volume": 1049
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 79.93,
              "target": 90,
              "volume": 976
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 70,
              "target": 90,
              "volume": 1259
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 67.69,
              "target": 90,
              "volume": 1014
            }
          ],
          "volume": 1014
        },
        "sla_expreso": {
          "value": 68.99,
          "target": 95,
          "volume": 287,
          "status": "danger",
          "delta": -26.01,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 63,
              "target": 95,
              "volume": 200
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 73.15,
              "target": 95,
              "volume": 149
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 74.17,
              "target": 95,
              "volume": 302
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 56.68,
              "target": 95,
              "volume": 247
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 56.98,
              "target": 95,
              "volume": 179
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 60.19,
              "target": 95,
              "volume": 309
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 53.1,
              "target": 95,
              "volume": 226
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 67.3,
              "target": 95,
              "volume": 263
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 54.42,
              "target": 95,
              "volume": 283
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 68.99,
              "target": 95,
              "volume": 287
            }
          ]
        },
        "fv_expreso": {
          "value": 85.84,
          "target": 90,
          "volume": 287,
          "status": "danger",
          "delta": -4.16,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 89.26,
              "target": 90,
              "volume": 200
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 84.71,
              "target": 90,
              "volume": 149
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 83.17,
              "target": 90,
              "volume": 302
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.73,
              "target": 90,
              "volume": 247
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.04,
              "target": 90,
              "volume": 179
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.07,
              "target": 90,
              "volume": 309
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 88.81,
              "target": 90,
              "volume": 226
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 78.05,
              "target": 90,
              "volume": 263
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 87.88,
              "target": 90,
              "volume": 283
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 85.84,
              "target": 90,
              "volume": 287
            }
          ]
        },
        "volume": 5429,
        "q": {
          "total": 5429,
          "paq_ar": 4415,
          "pas": 1014,
          "expreso": 287
        }
      }
    },
    {
      "id": "NODO_LPG",
      "code": "LPG",
      "name": "La Plata",
      "city": "La Plata",
      "mes_anterior": {
        "sla_paqar": {
          "value": 92.58,
          "target": 95,
          "delta": -2.42,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 96.46,
              "target": 95,
              "volume": 82461
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 95.85,
              "target": 95,
              "volume": 74197
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 97.15,
              "target": 95,
              "volume": 83466
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 90.08,
              "target": 95,
              "volume": 81715
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 95.99,
              "target": 95,
              "volume": 80758
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 97.22,
              "target": 95,
              "volume": 83953
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 97.17,
              "target": 95,
              "volume": 86097
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 97.44,
              "target": 95,
              "volume": 80773
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 97.2,
              "target": 95,
              "volume": 82730
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 97.37,
              "target": 95,
              "volume": 85428
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 96.95,
              "target": 95,
              "volume": 33660
            }
          ],
          "volume": 83366
        },
        "fv_paqar": {
          "value": 87.62,
          "target": 90,
          "delta": -2.38,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.91,
              "target": 90,
              "volume": 41857
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 81.89,
              "target": 90,
              "volume": 37312
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 81.48,
              "target": 90,
              "volume": 40756
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 77.5,
              "target": 90,
              "volume": 39350
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 79.57,
              "target": 90,
              "volume": 38893
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 81.81,
              "target": 90,
              "volume": 40357
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 81.8,
              "target": 90,
              "volume": 42126
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 81.89,
              "target": 90,
              "volume": 40273
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 85.9,
              "target": 90,
              "volume": 42326
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 87.97,
              "target": 90,
              "volume": 43599
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 89.36,
              "target": 90,
              "volume": 16372
            }
          ],
          "volume": 83366
        },
        "sla_pas": {
          "value": 94.84,
          "target": 95,
          "delta": -0.16,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 95.52,
              "target": 95,
              "volume": 28718
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 92.34,
              "target": 95,
              "volume": 48327
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 85.84,
              "target": 95,
              "volume": 52823
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 84.49,
              "target": 95,
              "volume": 50438
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 91.15,
              "target": 95,
              "volume": 58615
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 91.93,
              "target": 95,
              "volume": 38061
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 92.69,
              "target": 95,
              "volume": 37963
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 94.92,
              "target": 95,
              "volume": 44797
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 95.12,
              "target": 95,
              "volume": 34961
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 95.86,
              "target": 95,
              "volume": 9142
            }
          ],
          "volume": 25313
        },
        "fv_pas": {
          "value": 68.47,
          "target": 90,
          "delta": -21.53,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 58.97,
              "target": 90,
              "volume": 28718
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 56.97,
              "target": 90,
              "volume": 48327
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 53.44,
              "target": 90,
              "volume": 52823
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 54.41,
              "target": 90,
              "volume": 50438
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 52.97,
              "target": 90,
              "volume": 58615
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 53.7,
              "target": 90,
              "volume": 38061
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 54.79,
              "target": 90,
              "volume": 37963
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 56.36,
              "target": 90,
              "volume": 44797
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 62.76,
              "target": 90,
              "volume": 34961
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 63.98,
              "target": 90,
              "volume": 9142
            }
          ],
          "volume": 25313
        },
        "sla_expreso": {
          "value": 63.65,
          "target": 95,
          "volume": 5202,
          "status": "danger",
          "delta": -31.35
        },
        "fv_expreso": {
          "value": 89.45,
          "target": 90,
          "volume": 5202,
          "status": "warning",
          "delta": -0.55
        },
        "volume": 108679,
        "q": {
          "total": 108679,
          "paq_ar": 83366,
          "pas": 25313,
          "expreso": 5202
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 85.92,
          "target": 95,
          "delta": -9.08,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.05,
              "target": 95,
              "volume": 5474
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.89,
              "target": 95,
              "volume": 4881
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 93.01,
              "target": 95,
              "volume": 4722
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 93.37,
              "target": 95,
              "volume": 4752
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 94.14,
              "target": 95,
              "volume": 8006
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 91.38,
              "target": 95,
              "volume": 7954
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 88.88,
              "target": 95,
              "volume": 5522
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.58,
              "target": 95,
              "volume": 6448
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 86.86,
              "target": 95,
              "volume": 6028
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 85.92,
              "target": 95,
              "volume": 5101
            }
          ],
          "volume": 5101
        },
        "fv_paqar": {
          "value": 87.74,
          "target": 90,
          "delta": -2.26,
          "status": "warning",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 89,
              "target": 90,
              "volume": 5474
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 88.11,
              "target": 90,
              "volume": 4881
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 88.9,
              "target": 90,
              "volume": 4722
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 87.83,
              "target": 90,
              "volume": 4752
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.94,
              "target": 90,
              "volume": 8006
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 86.67,
              "target": 90,
              "volume": 7954
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 87.95,
              "target": 90,
              "volume": 5522
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.46,
              "target": 90,
              "volume": 6448
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 84.6,
              "target": 90,
              "volume": 6028
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 87.74,
              "target": 90,
              "volume": 5101
            }
          ],
          "volume": 5101
        },
        "sla_pas": {
          "value": 90.85,
          "target": 95,
          "delta": -4.15,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 97.28,
              "target": 95,
              "volume": 1473
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.47,
              "target": 95,
              "volume": 1761
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 95.25,
              "target": 95,
              "volume": 2146
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 95.99,
              "target": 95,
              "volume": 1991
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 91.53,
              "target": 95,
              "volume": 1855
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 82.67,
              "target": 95,
              "volume": 1387
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.21,
              "target": 95,
              "volume": 1048
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.97,
              "target": 95,
              "volume": 971
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 92.39,
              "target": 95,
              "volume": 2531
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 93.72,
              "target": 95,
              "volume": 1334
            }
          ],
          "volume": 1334
        },
        "fv_pas": {
          "value": 68.74,
          "target": 90,
          "delta": -21.26,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 63.76,
              "target": 90,
              "volume": 1473
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 70.49,
              "target": 90,
              "volume": 1761
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 71.83,
              "target": 90,
              "volume": 2146
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 70.72,
              "target": 90,
              "volume": 1991
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.75,
              "target": 90,
              "volume": 1855
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 71.84,
              "target": 90,
              "volume": 1387
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 64.62,
              "target": 90,
              "volume": 1048
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 68.57,
              "target": 90,
              "volume": 971
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 66.05,
              "target": 90,
              "volume": 2531
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 70.2,
              "target": 90,
              "volume": 1334
            }
          ],
          "volume": 1334
        },
        "sla_expreso": {
          "value": 54.42,
          "target": 95,
          "volume": 452,
          "status": "danger",
          "delta": -40.58,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 62.46,
              "target": 95,
              "volume": 293
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 72.61,
              "target": 95,
              "volume": 241
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 76.22,
              "target": 95,
              "volume": 576
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 61.47,
              "target": 95,
              "volume": 340
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 51.94,
              "target": 95,
              "volume": 283
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 56.33,
              "target": 95,
              "volume": 458
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 60.11,
              "target": 95,
              "volume": 366
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 45.34,
              "target": 95,
              "volume": 461
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 49.75,
              "target": 95,
              "volume": 402
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 54.42,
              "target": 95,
              "volume": 452
            }
          ]
        },
        "fv_expreso": {
          "value": 95.1,
          "target": 90,
          "volume": 452,
          "status": "ok",
          "delta": 5.1,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 90.11,
              "target": 90,
              "volume": 293
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 88.55,
              "target": 90,
              "volume": 241
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 92.99,
              "target": 90,
              "volume": 576
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 90.75,
              "target": 90,
              "volume": 340
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 92.52,
              "target": 90,
              "volume": 283
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 88.76,
              "target": 90,
              "volume": 458
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 91.3,
              "target": 90,
              "volume": 366
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 90.76,
              "target": 90,
              "volume": 461
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 85.71,
              "target": 90,
              "volume": 402
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 95.1,
              "target": 90,
              "volume": 452
            }
          ]
        },
        "volume": 6435,
        "q": {
          "total": 6435,
          "paq_ar": 5101,
          "pas": 1334,
          "expreso": 452
        }
      }
    },
    {
      "id": "NODO_MDQ",
      "code": "MDQ",
      "name": "Mar del Plata",
      "city": "Mar del Plata",
      "mes_anterior": {
        "sla_paqar": {
          "value": 94.8,
          "target": 95,
          "delta": -0.2,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 94.84,
              "target": 95,
              "volume": 86454
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 96.13,
              "target": 95,
              "volume": 76300
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 96.36,
              "target": 95,
              "volume": 79685
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 95.28,
              "target": 95,
              "volume": 75540
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 95.68,
              "target": 95,
              "volume": 74998
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 96.73,
              "target": 95,
              "volume": 76436
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 96.92,
              "target": 95,
              "volume": 77506
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 97.15,
              "target": 95,
              "volume": 73811
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 96.6,
              "target": 95,
              "volume": 75153
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 96.58,
              "target": 95,
              "volume": 75025
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 97.45,
              "target": 95,
              "volume": 29144
            }
          ],
          "volume": 78604
        },
        "fv_paqar": {
          "value": 86.54,
          "target": 90,
          "delta": -3.46,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.52,
              "target": 90,
              "volume": 50785
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 81.55,
              "target": 90,
              "volume": 44561
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 80.47,
              "target": 90,
              "volume": 45545
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 81.95,
              "target": 90,
              "volume": 43427
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 82.08,
              "target": 90,
              "volume": 43578
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 84.09,
              "target": 90,
              "volume": 44326
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 84.12,
              "target": 90,
              "volume": 45418
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 85.86,
              "target": 90,
              "volume": 43806
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 90.8,
              "target": 90,
              "volume": 44866
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 91.17,
              "target": 90,
              "volume": 44875
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 88.56,
              "target": 90,
              "volume": 16768
            }
          ],
          "volume": 78604
        },
        "sla_pas": {
          "value": 85.12,
          "target": 95,
          "delta": -9.88,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 89.17,
              "target": 95,
              "volume": 19361
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 66.55,
              "target": 95,
              "volume": 49739
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 88.87,
              "target": 95,
              "volume": 49113
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 82.45,
              "target": 95,
              "volume": 45027
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 75.95,
              "target": 95,
              "volume": 52845
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 85.77,
              "target": 95,
              "volume": 34613
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 94.18,
              "target": 95,
              "volume": 31832
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 95.86,
              "target": 95,
              "volume": 38202
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 93.68,
              "target": 95,
              "volume": 30964
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 79.54,
              "target": 95,
              "volume": 8168
            }
          ],
          "volume": 21397
        },
        "fv_pas": {
          "value": 63.64,
          "target": 90,
          "delta": -26.36,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 60.55,
              "target": 90,
              "volume": 19361
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 52.05,
              "target": 90,
              "volume": 49739
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 44.92,
              "target": 90,
              "volume": 49113
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 49.07,
              "target": 90,
              "volume": 45027
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 48.33,
              "target": 90,
              "volume": 52845
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 48.14,
              "target": 90,
              "volume": 34613
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 48.86,
              "target": 90,
              "volume": 31832
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 49.5,
              "target": 90,
              "volume": 38202
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 55.59,
              "target": 90,
              "volume": 30964
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 59.12,
              "target": 90,
              "volume": 8168
            }
          ],
          "volume": 21397
        },
        "sla_expreso": {
          "value": 64.17,
          "target": 95,
          "volume": 4407,
          "status": "danger",
          "delta": -30.83
        },
        "fv_expreso": {
          "value": 79.69,
          "target": 90,
          "volume": 4407,
          "status": "danger",
          "delta": -10.31
        },
        "volume": 100001,
        "q": {
          "total": 100001,
          "paq_ar": 78604,
          "pas": 21397,
          "expreso": 4407
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 94.51,
          "target": 95,
          "delta": -0.49,
          "status": "warning",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 95.37,
              "target": 95,
              "volume": 5049
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.51,
              "target": 95,
              "volume": 4213
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 95.7,
              "target": 95,
              "volume": 4278
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 94.59,
              "target": 95,
              "volume": 5714
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 94.66,
              "target": 95,
              "volume": 7059
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 94.14,
              "target": 95,
              "volume": 7252
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.72,
              "target": 95,
              "volume": 5701
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 93.3,
              "target": 95,
              "volume": 6088
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 93.06,
              "target": 95,
              "volume": 5924
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 94.51,
              "target": 95,
              "volume": 4975
            }
          ],
          "volume": 4975
        },
        "fv_paqar": {
          "value": 85.6,
          "target": 90,
          "delta": -4.4,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.31,
              "target": 90,
              "volume": 5049
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 87.66,
              "target": 90,
              "volume": 4213
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 88.24,
              "target": 90,
              "volume": 4278
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.38,
              "target": 90,
              "volume": 5714
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.28,
              "target": 90,
              "volume": 7059
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.69,
              "target": 90,
              "volume": 7252
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 83.55,
              "target": 90,
              "volume": 5701
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 81.98,
              "target": 90,
              "volume": 6088
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 83.81,
              "target": 90,
              "volume": 5924
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 85.6,
              "target": 90,
              "volume": 4975
            }
          ],
          "volume": 4975
        },
        "sla_pas": {
          "value": 85.87,
          "target": 95,
          "delta": -9.13,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 95.93,
              "target": 95,
              "volume": 666
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 68.38,
              "target": 95,
              "volume": 1353
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 81.4,
              "target": 95,
              "volume": 1243
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 73.02,
              "target": 95,
              "volume": 1042
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 76.33,
              "target": 95,
              "volume": 1249
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 76.05,
              "target": 95,
              "volume": 1488
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 89.13,
              "target": 95,
              "volume": 1577
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 89.25,
              "target": 95,
              "volume": 745
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 89.23,
              "target": 95,
              "volume": 1761
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 80.42,
              "target": 95,
              "volume": 1889
            }
          ],
          "volume": 1889
        },
        "fv_pas": {
          "value": 67.55,
          "target": 90,
          "delta": -22.45,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 66.42,
              "target": 90,
              "volume": 666
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 54.84,
              "target": 90,
              "volume": 1353
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 57.05,
              "target": 90,
              "volume": 1243
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 65.17,
              "target": 90,
              "volume": 1042
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 61.41,
              "target": 90,
              "volume": 1249
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 67.84,
              "target": 90,
              "volume": 1488
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 65.06,
              "target": 90,
              "volume": 1577
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 61.11,
              "target": 90,
              "volume": 745
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 68.47,
              "target": 90,
              "volume": 1761
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 68.7,
              "target": 90,
              "volume": 1889
            }
          ],
          "volume": 1889
        },
        "sla_expreso": {
          "value": 65.66,
          "target": 95,
          "volume": 396,
          "status": "danger",
          "delta": -29.34,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 57.28,
              "target": 95,
              "volume": 309
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 58.69,
              "target": 95,
              "volume": 213
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 76.58,
              "target": 95,
              "volume": 427
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 58.06,
              "target": 95,
              "volume": 310
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 65.11,
              "target": 95,
              "volume": 278
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 57.54,
              "target": 95,
              "volume": 398
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 61.4,
              "target": 95,
              "volume": 272
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 63.64,
              "target": 95,
              "volume": 341
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 51.4,
              "target": 95,
              "volume": 430
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 65.66,
              "target": 95,
              "volume": 396
            }
          ]
        },
        "fv_expreso": {
          "value": 72.39,
          "target": 90,
          "volume": 396,
          "status": "danger",
          "delta": -17.61,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 77.67,
              "target": 90,
              "volume": 309
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 81.88,
              "target": 90,
              "volume": 213
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 84.3,
              "target": 90,
              "volume": 427
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 81.35,
              "target": 90,
              "volume": 310
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 74.59,
              "target": 90,
              "volume": 278
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 78.35,
              "target": 90,
              "volume": 398
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 77.7,
              "target": 90,
              "volume": 272
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 73.71,
              "target": 90,
              "volume": 341
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 69.77,
              "target": 90,
              "volume": 430
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 72.39,
              "target": 90,
              "volume": 396
            }
          ]
        },
        "volume": 6864,
        "q": {
          "total": 6864,
          "paq_ar": 4975,
          "pas": 1889,
          "expreso": 396
        }
      }
    },
    {
      "id": "NODO_MER",
      "code": "MER",
      "name": "Mercedes",
      "city": "Mercedes",
      "mes_anterior": {
        "sla_paqar": {
          "value": 95.59,
          "target": 95,
          "delta": 0.59,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 95.8,
              "target": 95,
              "volume": 73117
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 97.29,
              "target": 95,
              "volume": 63166
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 97.99,
              "target": 95,
              "volume": 72545
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 97.59,
              "target": 95,
              "volume": 73657
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 97.63,
              "target": 95,
              "volume": 72489
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 98.02,
              "target": 95,
              "volume": 78437
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 98.09,
              "target": 95,
              "volume": 77541
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 98.38,
              "target": 95,
              "volume": 73128
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 97.8,
              "target": 95,
              "volume": 74260
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 97.77,
              "target": 95,
              "volume": 74312
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 97.78,
              "target": 95,
              "volume": 29676
            }
          ],
          "volume": 72721
        },
        "fv_paqar": {
          "value": 87.87,
          "target": 90,
          "delta": -2.13,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.25,
              "target": 90,
              "volume": 44335
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 82.04,
              "target": 90,
              "volume": 37469
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 81.07,
              "target": 90,
              "volume": 41694
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 81.56,
              "target": 90,
              "volume": 43359
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 80.54,
              "target": 90,
              "volume": 43639
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 80.45,
              "target": 90,
              "volume": 47178
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 81.87,
              "target": 90,
              "volume": 47241
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 83.35,
              "target": 90,
              "volume": 45784
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 85.7,
              "target": 90,
              "volume": 46657
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 86.9,
              "target": 90,
              "volume": 46992
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 89.91,
              "target": 90,
              "volume": 18495
            }
          ],
          "volume": 72721
        },
        "sla_pas": {
          "value": 90.02,
          "target": 95,
          "delta": -4.98,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 89.53,
              "target": 95,
              "volume": 17965
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 83.74,
              "target": 95,
              "volume": 32983
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 82.6,
              "target": 95,
              "volume": 36077
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 84.61,
              "target": 95,
              "volume": 34641
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 87.35,
              "target": 95,
              "volume": 38973
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 87.94,
              "target": 95,
              "volume": 25682
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 88.88,
              "target": 95,
              "volume": 26959
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 92.62,
              "target": 95,
              "volume": 32441
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 94.75,
              "target": 95,
              "volume": 25164
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 91.64,
              "target": 95,
              "volume": 6541
            }
          ],
          "volume": 17167
        },
        "fv_pas": {
          "value": 72.35,
          "target": 90,
          "delta": -17.65,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 59.05,
              "target": 90,
              "volume": 17965
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 57.27,
              "target": 90,
              "volume": 32983
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 55.24,
              "target": 90,
              "volume": 36077
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 55.86,
              "target": 90,
              "volume": 34641
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 55.72,
              "target": 90,
              "volume": 38973
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 56.88,
              "target": 90,
              "volume": 25682
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 58.94,
              "target": 90,
              "volume": 26959
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 56.72,
              "target": 90,
              "volume": 32441
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 62.02,
              "target": 90,
              "volume": 25164
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 69.97,
              "target": 90,
              "volume": 6541
            }
          ],
          "volume": 17167
        },
        "sla_expreso": {
          "value": 75.47,
          "target": 95,
          "volume": 4126,
          "status": "danger",
          "delta": -19.53
        },
        "fv_expreso": {
          "value": 85.97,
          "target": 90,
          "volume": 4126,
          "status": "danger",
          "delta": -4.03
        },
        "volume": 89888,
        "q": {
          "total": 89888,
          "paq_ar": 72721,
          "pas": 17167,
          "expreso": 4126
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 94.17,
          "target": 95,
          "delta": -0.83,
          "status": "warning",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 97.21,
              "target": 95,
              "volume": 4624
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.86,
              "target": 95,
              "volume": 4205
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 95.12,
              "target": 95,
              "volume": 4159
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 95.18,
              "target": 95,
              "volume": 4128
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 95.76,
              "target": 95,
              "volume": 7131
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 93.61,
              "target": 95,
              "volume": 6793
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.36,
              "target": 95,
              "volume": 4851
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 94.11,
              "target": 95,
              "volume": 5757
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 94.48,
              "target": 95,
              "volume": 5251
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 94.17,
              "target": 95,
              "volume": 4373
            }
          ],
          "volume": 4373
        },
        "fv_paqar": {
          "value": 88.59,
          "target": 90,
          "delta": -1.41,
          "status": "warning",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.5,
              "target": 90,
              "volume": 4624
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 89.27,
              "target": 90,
              "volume": 4205
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 89.79,
              "target": 90,
              "volume": 4159
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.8,
              "target": 90,
              "volume": 4128
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.02,
              "target": 90,
              "volume": 7131
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 84.63,
              "target": 90,
              "volume": 6793
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 85.7,
              "target": 90,
              "volume": 4851
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.4,
              "target": 90,
              "volume": 5757
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 88.66,
              "target": 90,
              "volume": 5251
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 88.59,
              "target": 90,
              "volume": 4373
            }
          ],
          "volume": 4373
        },
        "sla_pas": {
          "value": 84.84,
          "target": 95,
          "delta": -10.16,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 82.75,
              "target": 95,
              "volume": 1134
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 78.05,
              "target": 95,
              "volume": 948
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 90.58,
              "target": 95,
              "volume": 1307
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.2,
              "target": 95,
              "volume": 1100
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.26,
              "target": 95,
              "volume": 866
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 88.92,
              "target": 95,
              "volume": 1030
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.18,
              "target": 95,
              "volume": 1223
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 80.25,
              "target": 95,
              "volume": 1291
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 82.23,
              "target": 95,
              "volume": 1149
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 88.31,
              "target": 95,
              "volume": 726
            }
          ],
          "volume": 726
        },
        "fv_pas": {
          "value": 64.19,
          "target": 90,
          "delta": -25.81,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 80.31,
              "target": 90,
              "volume": 1134
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 75.33,
              "target": 90,
              "volume": 948
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 65.38,
              "target": 90,
              "volume": 1307
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 82.99,
              "target": 90,
              "volume": 1100
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.63,
              "target": 90,
              "volume": 866
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 78.84,
              "target": 90,
              "volume": 1030
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 78.22,
              "target": 90,
              "volume": 1223
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 72.27,
              "target": 90,
              "volume": 1291
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 73.99,
              "target": 90,
              "volume": 1149
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 69.27,
              "target": 90,
              "volume": 726
            }
          ],
          "volume": 726
        },
        "sla_expreso": {
          "value": 68.65,
          "target": 95,
          "volume": 370,
          "status": "danger",
          "delta": -26.35,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 80.18,
              "target": 95,
              "volume": 222
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 66.83,
              "target": 95,
              "volume": 208
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 78.85,
              "target": 95,
              "volume": 468
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 72.36,
              "target": 95,
              "volume": 246
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 75.11,
              "target": 95,
              "volume": 221
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 68.97,
              "target": 95,
              "volume": 377
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 73.99,
              "target": 95,
              "volume": 273
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 77.49,
              "target": 95,
              "volume": 342
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 64.49,
              "target": 95,
              "volume": 321
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 68.65,
              "target": 95,
              "volume": 370
            }
          ]
        },
        "fv_expreso": {
          "value": 91.88,
          "target": 90,
          "volume": 370,
          "status": "ok",
          "delta": 1.88,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 78.85,
              "target": 90,
              "volume": 222
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 86.55,
              "target": 90,
              "volume": 208
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 89.08,
              "target": 90,
              "volume": 468
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 85.16,
              "target": 90,
              "volume": 246
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.08,
              "target": 90,
              "volume": 221
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 86.09,
              "target": 90,
              "volume": 377
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 82.42,
              "target": 90,
              "volume": 273
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.04,
              "target": 90,
              "volume": 342
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 90.68,
              "target": 90,
              "volume": 321
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 91.88,
              "target": 90,
              "volume": 370
            }
          ]
        },
        "volume": 5099,
        "q": {
          "total": 5099,
          "paq_ar": 4373,
          "pas": 726,
          "expreso": 370
        }
      }
    },
    {
      "id": "NODO_PER",
      "code": "PER",
      "name": "Pergamino",
      "city": "Pergamino",
      "mes_anterior": {
        "sla_paqar": {
          "value": 95.75,
          "target": 95,
          "delta": 0.75,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 94.31,
              "target": 95,
              "volume": 79043
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 97.31,
              "target": 95,
              "volume": 71127
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 97.76,
              "target": 95,
              "volume": 80807
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 97.6,
              "target": 95,
              "volume": 81807
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 97.7,
              "target": 95,
              "volume": 83557
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 98.18,
              "target": 95,
              "volume": 88394
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 98.04,
              "target": 95,
              "volume": 84967
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 98.47,
              "target": 95,
              "volume": 84234
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 98.5,
              "target": 95,
              "volume": 88340
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 98.31,
              "target": 95,
              "volume": 90547
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 98,
              "target": 95,
              "volume": 34843
            }
          ],
          "volume": 86845
        },
        "fv_paqar": {
          "value": 87.36,
          "target": 90,
          "delta": -2.64,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 74.85,
              "target": 90,
              "volume": 53260
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 80.92,
              "target": 90,
              "volume": 47614
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 79.58,
              "target": 90,
              "volume": 54241
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 81.18,
              "target": 90,
              "volume": 54133
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 86.21,
              "target": 90,
              "volume": 55284
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 86.41,
              "target": 90,
              "volume": 58303
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 86.35,
              "target": 90,
              "volume": 55886
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 86.46,
              "target": 90,
              "volume": 57251
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 87.4,
              "target": 90,
              "volume": 60287
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 89.28,
              "target": 90,
              "volume": 61938
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 89.61,
              "target": 90,
              "volume": 23390
            }
          ],
          "volume": 86845
        },
        "sla_pas": {
          "value": 94.09,
          "target": 95,
          "delta": -0.91,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 92.41,
              "target": 95,
              "volume": 20292
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 87.19,
              "target": 95,
              "volume": 35806
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 91.3,
              "target": 95,
              "volume": 40976
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 90.68,
              "target": 95,
              "volume": 38936
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 91.54,
              "target": 95,
              "volume": 42446
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 94.72,
              "target": 95,
              "volume": 29162
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 94.88,
              "target": 95,
              "volume": 25961
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 92.62,
              "target": 95,
              "volume": 34632
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 95.73,
              "target": 95,
              "volume": 28969
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 95.34,
              "target": 95,
              "volume": 6517
            }
          ],
          "volume": 19205
        },
        "fv_pas": {
          "value": 66.9,
          "target": 90,
          "delta": -23.1,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 60.37,
              "target": 90,
              "volume": 20292
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 58.42,
              "target": 90,
              "volume": 35806
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 57.59,
              "target": 90,
              "volume": 40976
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 59.79,
              "target": 90,
              "volume": 38936
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 57.71,
              "target": 90,
              "volume": 42446
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 59.56,
              "target": 90,
              "volume": 29162
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 59.69,
              "target": 90,
              "volume": 25961
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 60.63,
              "target": 90,
              "volume": 34632
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 63.14,
              "target": 90,
              "volume": 28969
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 61.29,
              "target": 90,
              "volume": 6517
            }
          ],
          "volume": 19205
        },
        "sla_expreso": {
          "value": 78.07,
          "target": 95,
          "volume": 7232,
          "status": "danger",
          "delta": -16.93
        },
        "fv_expreso": {
          "value": 83.41,
          "target": 90,
          "volume": 7232,
          "status": "danger",
          "delta": -6.59
        },
        "volume": 106050,
        "q": {
          "total": 106050,
          "paq_ar": 86845,
          "pas": 19205,
          "expreso": 7232
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 94.56,
          "target": 95,
          "delta": -0.44,
          "status": "warning",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.82,
              "target": 95,
              "volume": 5812
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.81,
              "target": 95,
              "volume": 4855
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 95.04,
              "target": 95,
              "volume": 4902
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 93.5,
              "target": 95,
              "volume": 5398
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 95.57,
              "target": 95,
              "volume": 7804
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 94.89,
              "target": 95,
              "volume": 8304
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.92,
              "target": 95,
              "volume": 5935
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 94.55,
              "target": 95,
              "volume": 6530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 93.1,
              "target": 95,
              "volume": 6389
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 94.56,
              "target": 95,
              "volume": 5353
            }
          ],
          "volume": 5353
        },
        "fv_paqar": {
          "value": 86.94,
          "target": 90,
          "delta": -3.06,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.27,
              "target": 90,
              "volume": 5812
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 88.52,
              "target": 90,
              "volume": 4855
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 88.76,
              "target": 90,
              "volume": 4902
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.6,
              "target": 90,
              "volume": 5398
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.82,
              "target": 90,
              "volume": 7804
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.18,
              "target": 90,
              "volume": 8304
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 87.19,
              "target": 90,
              "volume": 5935
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.41,
              "target": 90,
              "volume": 6530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 85.94,
              "target": 90,
              "volume": 6389
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 86.94,
              "target": 90,
              "volume": 5353
            }
          ],
          "volume": 5353
        },
        "sla_pas": {
          "value": 94.2,
          "target": 95,
          "delta": -0.8,
          "status": "warning",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 94.32,
              "target": 95,
              "volume": 1383
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 94.16,
              "target": 95,
              "volume": 1235
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 78.37,
              "target": 95,
              "volume": 1325
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 91.07,
              "target": 95,
              "volume": 1407
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 90.76,
              "target": 95,
              "volume": 1323
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 94.28,
              "target": 95,
              "volume": 1173
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.78,
              "target": 95,
              "volume": 1268
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.55,
              "target": 95,
              "volume": 1207
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 85.54,
              "target": 95,
              "volume": 1317
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 94.96,
              "target": 95,
              "volume": 1094
            }
          ],
          "volume": 1094
        },
        "fv_pas": {
          "value": 62.98,
          "target": 90,
          "delta": -27.02,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 77.36,
              "target": 90,
              "volume": 1383
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 65.91,
              "target": 90,
              "volume": 1235
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 70.81,
              "target": 90,
              "volume": 1325
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 72.3,
              "target": 90,
              "volume": 1407
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 77.04,
              "target": 90,
              "volume": 1323
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 71.71,
              "target": 90,
              "volume": 1173
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 66.84,
              "target": 90,
              "volume": 1268
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 74.2,
              "target": 90,
              "volume": 1207
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 66.56,
              "target": 90,
              "volume": 1317
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 68.67,
              "target": 90,
              "volume": 1094
            }
          ],
          "volume": 1094
        },
        "sla_expreso": {
          "value": 78.22,
          "target": 95,
          "volume": 606,
          "status": "danger",
          "delta": -16.78,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 85.16,
              "target": 95,
              "volume": 438
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 81.76,
              "target": 95,
              "volume": 340
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 79.53,
              "target": 95,
              "volume": 772
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 63.54,
              "target": 95,
              "volume": 469
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 66.5,
              "target": 95,
              "volume": 397
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 62.28,
              "target": 95,
              "volume": 639
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 74.74,
              "target": 95,
              "volume": 483
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 82.23,
              "target": 95,
              "volume": 574
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 66.73,
              "target": 95,
              "volume": 544
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 78.22,
              "target": 95,
              "volume": 606
            }
          ]
        },
        "fv_expreso": {
          "value": 79.93,
          "target": 90,
          "volume": 606,
          "status": "danger",
          "delta": -10.07,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 83.09,
              "target": 90,
              "volume": 438
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 84.92,
              "target": 90,
              "volume": 340
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 87.34,
              "target": 90,
              "volume": 772
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 84.17,
              "target": 90,
              "volume": 469
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 81.82,
              "target": 90,
              "volume": 397
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.04,
              "target": 90,
              "volume": 639
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 83.15,
              "target": 90,
              "volume": 483
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 80.74,
              "target": 90,
              "volume": 574
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 88.89,
              "target": 90,
              "volume": 544
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 79.93,
              "target": 90,
              "volume": 606
            }
          ]
        },
        "volume": 6447,
        "q": {
          "total": 6447,
          "paq_ar": 5353,
          "pas": 1094,
          "expreso": 606
        }
      }
    },
    {
      "id": "NODO_RSA",
      "code": "RSA",
      "name": "Santa Rosa",
      "city": "Santa Rosa",
      "mes_anterior": {
        "sla_paqar": {
          "value": 96.27,
          "target": 95,
          "delta": 1.27,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 96.88,
              "target": 95,
              "volume": 32797
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 96.94,
              "target": 95,
              "volume": 30089
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 96.95,
              "target": 95,
              "volume": 35374
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 96.69,
              "target": 95,
              "volume": 34410
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 96.79,
              "target": 95,
              "volume": 34903
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 97.24,
              "target": 95,
              "volume": 37580
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 96.86,
              "target": 95,
              "volume": 37351
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 96.84,
              "target": 95,
              "volume": 33782
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 97.1,
              "target": 95,
              "volume": 33721
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 96.75,
              "target": 95,
              "volume": 33251
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 96.81,
              "target": 95,
              "volume": 15040
            }
          ],
          "volume": 32097
        },
        "fv_paqar": {
          "value": 83.78,
          "target": 90,
          "delta": -6.22,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 72.99,
              "target": 90,
              "volume": 18286
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 71.9,
              "target": 90,
              "volume": 16079
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 60.69,
              "target": 90,
              "volume": 18268
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 71.94,
              "target": 90,
              "volume": 18397
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 71.03,
              "target": 90,
              "volume": 18946
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 79.99,
              "target": 90,
              "volume": 20767
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 79.43,
              "target": 90,
              "volume": 21389
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 80.87,
              "target": 90,
              "volume": 20029
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 82.7,
              "target": 90,
              "volume": 20678
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 83.14,
              "target": 90,
              "volume": 20420
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 86.32,
              "target": 90,
              "volume": 8978
            }
          ],
          "volume": 32097
        },
        "sla_pas": {
          "value": 84.68,
          "target": 95,
          "delta": -10.32,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 75.54,
              "target": 95,
              "volume": 827
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 55.1,
              "target": 95,
              "volume": 1942
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 73.42,
              "target": 95,
              "volume": 1411
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 70.74,
              "target": 95,
              "volume": 1604
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 80.46,
              "target": 95,
              "volume": 1605
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 67.88,
              "target": 95,
              "volume": 1455
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 76.2,
              "target": 95,
              "volume": 1548
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 74.67,
              "target": 95,
              "volume": 1350
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 78.21,
              "target": 95,
              "volume": 1455
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 70,
              "target": 95,
              "volume": 360
            }
          ],
          "volume": 888
        },
        "fv_pas": {
          "value": 60.02,
          "target": 90,
          "delta": -29.98,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 58.77,
              "target": 90,
              "volume": 827
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 51.54,
              "target": 90,
              "volume": 1942
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 59.46,
              "target": 90,
              "volume": 1411
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 62.16,
              "target": 90,
              "volume": 1604
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 59.88,
              "target": 90,
              "volume": 1605
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 61.44,
              "target": 90,
              "volume": 1455
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 62.92,
              "target": 90,
              "volume": 1548
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 56.89,
              "target": 90,
              "volume": 1350
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 60.55,
              "target": 90,
              "volume": 1455
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 70.56,
              "target": 90,
              "volume": 360
            }
          ],
          "volume": 888
        },
        "sla_expreso": {
          "value": 57.09,
          "target": 95,
          "volume": 1135,
          "status": "danger",
          "delta": -37.91
        },
        "fv_expreso": {
          "value": 80,
          "target": 90,
          "volume": 1135,
          "status": "danger",
          "delta": -10
        },
        "volume": 32985,
        "q": {
          "total": 32985,
          "paq_ar": 32097,
          "pas": 888,
          "expreso": 1135
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.14,
          "target": 95,
          "delta": 1.14,
          "status": "ok",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.73,
              "target": 95,
              "volume": 2171
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 97.13,
              "target": 95,
              "volume": 1776
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 96.45,
              "target": 95,
              "volume": 1691
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 96.27,
              "target": 95,
              "volume": 1983
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 96.31,
              "target": 95,
              "volume": 3169
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 95.94,
              "target": 95,
              "volume": 2782
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 96.64,
              "target": 95,
              "volume": 2146
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 97.15,
              "target": 95,
              "volume": 2382
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 96.74,
              "target": 95,
              "volume": 2148
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 96.14,
              "target": 95,
              "volume": 1839
            }
          ],
          "volume": 1839
        },
        "fv_paqar": {
          "value": 82.57,
          "target": 90,
          "delta": -7.43,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 84.59,
              "target": 90,
              "volume": 2171
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 87.26,
              "target": 90,
              "volume": 1776
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 82.07,
              "target": 90,
              "volume": 1691
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 83.68,
              "target": 90,
              "volume": 1983
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.72,
              "target": 90,
              "volume": 3169
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 80.13,
              "target": 90,
              "volume": 2782
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 81.11,
              "target": 90,
              "volume": 2146
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 82.38,
              "target": 90,
              "volume": 2382
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 81.36,
              "target": 90,
              "volume": 2148
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 82.57,
              "target": 90,
              "volume": 1839
            }
          ],
          "volume": 1839
        },
        "sla_pas": {
          "value": 91.67,
          "target": 95,
          "delta": -3.33,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 73.61,
              "target": 95,
              "volume": 81
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 49.17,
              "target": 95,
              "volume": 67
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 71.27,
              "target": 95,
              "volume": 161
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 95.43,
              "target": 95,
              "volume": 65
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 75.73,
              "target": 95,
              "volume": 61
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 75.47,
              "target": 95,
              "volume": 67
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 80,
              "target": 95,
              "volume": 53
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 88.79,
              "target": 95,
              "volume": 79
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 69.42,
              "target": 95,
              "volume": 63
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 94.22,
              "target": 95,
              "volume": 36
            }
          ],
          "volume": 36
        },
        "fv_pas": {
          "value": 41.67,
          "target": 90,
          "delta": -48.33,
          "status": "danger",
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 88.72,
              "target": 90,
              "volume": 81
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 50,
              "target": 90,
              "volume": 67
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 82.37,
              "target": 90,
              "volume": 161
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 86.21,
              "target": 90,
              "volume": 65
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 55.59,
              "target": 90,
              "volume": 61
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 56.42,
              "target": 90,
              "volume": 67
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 63.79,
              "target": 90,
              "volume": 53
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 46.24,
              "target": 90,
              "volume": 79
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 79.67,
              "target": 90,
              "volume": 63
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 41.35,
              "target": 90,
              "volume": 36
            }
          ],
          "volume": 36
        },
        "sla_expreso": {
          "value": 47.78,
          "target": 95,
          "volume": 90,
          "status": "danger",
          "delta": -47.22,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 61.11,
              "target": 95,
              "volume": 72
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 60.71,
              "target": 95,
              "volume": 56
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 59.63,
              "target": 95,
              "volume": 109
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 59.38,
              "target": 95,
              "volume": 64
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 55,
              "target": 95,
              "volume": 60
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 49.09,
              "target": 95,
              "volume": 110
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 58.57,
              "target": 95,
              "volume": 70
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 63.54,
              "target": 95,
              "volume": 96
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 61,
              "target": 95,
              "volume": 100
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 47.78,
              "target": 95,
              "volume": 90
            }
          ]
        },
        "fv_expreso": {
          "value": 68,
          "target": 90,
          "volume": 90,
          "status": "danger",
          "delta": -22,
          "series": [
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 77.5,
              "target": 90,
              "volume": 72
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 90.91,
              "target": 90,
              "volume": 56
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 78.57,
              "target": 90,
              "volume": 109
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 70.59,
              "target": 90,
              "volume": 64
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 79.41,
              "target": 90,
              "volume": 60
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 83.02,
              "target": 90,
              "volume": 110
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.21,
              "target": 90,
              "volume": 70
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 68.63,
              "target": 90,
              "volume": 96
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 80,
              "target": 90,
              "volume": 100
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 68,
              "target": 90,
              "volume": 90
            }
          ]
        },
        "volume": 1875,
        "q": {
          "total": 1875,
          "paq_ar": 1839,
          "pas": 36,
          "expreso": 90
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
        [
          "10 Dic",
          96.32,
          27935
        ],
        [
          "11 Dic",
          96.87,
          23940
        ],
        [
          "14 Dic",
          95.04,
          23668
        ],
        [
          "15 Dic",
          94.4,
          26538
        ],
        [
          "16 Dic",
          95.22,
          40054
        ],
        [
          "17 Dic",
          94.01,
          39661
        ],
        [
          "18 Dic",
          93.23,
          29110
        ],
        [
          "21 Dic",
          92.84,
          32735
        ],
        [
          "22 Dic",
          92.61,
          30927
        ],
        [
          "23 Dic",
          93.11,
          26056
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          95.43,
          423950
        ],
        [
          "Feb",
          96.54,
          378645
        ],
        [
          "Mar",
          97.13,
          424021
        ],
        [
          "Abr",
          94.72,
          420708
        ],
        [
          "May",
          96.39,
          420527
        ],
        [
          "Jun",
          97.52,
          440398
        ],
        [
          "Jul",
          97.36,
          439062
        ],
        [
          "Ago",
          97.68,
          416923
        ],
        [
          "Sep",
          97.1,
          425633
        ],
        [
          "Oct",
          97.23,
          427949
        ],
        [
          "Nov",
          97.4,
          169895
        ]
      ]
    },
    "fvPaq": {
      "Último día operativo": [
        [
          "10 Dic",
          87.94,
          27935
        ],
        [
          "11 Dic",
          88.74,
          23940
        ],
        [
          "14 Dic",
          88.65,
          23668
        ],
        [
          "15 Dic",
          88.19,
          26538
        ],
        [
          "16 Dic",
          87.8,
          40054
        ],
        [
          "17 Dic",
          85.52,
          39661
        ],
        [
          "18 Dic",
          86.27,
          29110
        ],
        [
          "21 Dic",
          85.06,
          32735
        ],
        [
          "22 Dic",
          86.09,
          30927
        ],
        [
          "23 Dic",
          87.29,
          26056
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          78.71,
          245605
        ],
        [
          "Feb",
          80.7,
          216728
        ],
        [
          "Mar",
          78.94,
          237233
        ],
        [
          "Abr",
          80.03,
          237398
        ],
        [
          "May",
          81.29,
          239929
        ],
        [
          "Jun",
          83.07,
          251355
        ],
        [
          "Jul",
          83.11,
          253241
        ],
        [
          "Ago",
          84.33,
          246981
        ],
        [
          "Sep",
          87,
          255177
        ],
        [
          "Oct",
          88.47,
          257012
        ],
        [
          "Nov",
          89.31,
          99251
        ]
      ]
    },
    "slaPas": {
      "Último día operativo": [
        [
          "10 Dic",
          92.01,
          5778
        ],
        [
          "11 Dic",
          88.35,
          6257
        ],
        [
          "14 Dic",
          90.91,
          6742
        ],
        [
          "15 Dic",
          84.53,
          6702
        ],
        [
          "16 Dic",
          86.22,
          6515
        ],
        [
          "17 Dic",
          89.77,
          6310
        ],
        [
          "18 Dic",
          86.62,
          6218
        ],
        [
          "21 Dic",
          90.23,
          5269
        ],
        [
          "22 Dic",
          89.59,
          8080
        ],
        [
          "23 Dic",
          88.78,
          6093
        ]
      ],
      "Mes en curso": [
        [
          "Feb",
          90.87,
          100641
        ],
        [
          "Mar",
          80.52,
          196459
        ],
        [
          "Abr",
          86.48,
          209493
        ],
        [
          "May",
          82.89,
          198482
        ],
        [
          "Jun",
          84.86,
          231784
        ],
        [
          "Jul",
          88.95,
          153577
        ],
        [
          "Ago",
          91.21,
          147582
        ],
        [
          "Sep",
          92.88,
          178862
        ],
        [
          "Oct",
          93.61,
          144099
        ],
        [
          "Nov",
          88.7,
          36445
        ]
      ]
    },
    "fvPas": {
      "Último día operativo": [
        [
          "10 Dic",
          71.62,
          5778
        ],
        [
          "11 Dic",
          68.93,
          6257
        ],
        [
          "14 Dic",
          67.93,
          6742
        ],
        [
          "15 Dic",
          70.65,
          6702
        ],
        [
          "16 Dic",
          68.73,
          6515
        ],
        [
          "17 Dic",
          68.24,
          6310
        ],
        [
          "18 Dic",
          69.33,
          6218
        ],
        [
          "21 Dic",
          69.8,
          5269
        ],
        [
          "22 Dic",
          69.44,
          8080
        ],
        [
          "23 Dic",
          66.54,
          6093
        ]
      ],
      "Mes en curso": [
        [
          "Feb",
          59.98,
          100641
        ],
        [
          "Mar",
          56.44,
          196459
        ],
        [
          "Abr",
          53.21,
          209493
        ],
        [
          "May",
          54.89,
          198482
        ],
        [
          "Jun",
          53.8,
          231784
        ],
        [
          "Jul",
          54.64,
          153577
        ],
        [
          "Ago",
          55.8,
          147582
        ],
        [
          "Sep",
          56.18,
          178862
        ],
        [
          "Oct",
          61.3,
          144099
        ],
        [
          "Nov",
          63.94,
          36445
        ]
      ]
    },
    "slaExpreso": {
      "Último día operativo": [
        [
          "10 Dic",
          70.47,
          1534
        ],
        [
          "11 Dic",
          71.25,
          1207
        ],
        [
          "14 Dic",
          76.79,
          2654
        ],
        [
          "15 Dic",
          62.23,
          1676
        ],
        [
          "16 Dic",
          62.98,
          1418
        ],
        [
          "17 Dic",
          60.45,
          2291
        ],
        [
          "18 Dic",
          65.74,
          1690
        ],
        [
          "21 Dic",
          67.45,
          2077
        ],
        [
          "22 Dic",
          57.98,
          2080
        ],
        [
          "23 Dic",
          67.01,
          2201
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          68.42,
          22762
        ],
        [
          "Feb",
          76.05,
          20709
        ],
        [
          "Mar",
          78.25,
          22013
        ],
        [
          "Abr",
          69.36,
          20097
        ],
        [
          "May",
          75.01,
          21991
        ],
        [
          "Jun",
          78.55,
          24223
        ],
        [
          "Jul",
          78.36,
          24184
        ],
        [
          "Ago",
          79.37,
          22767
        ],
        [
          "Sep",
          76.26,
          23169
        ],
        [
          "Oct",
          79.22,
          26351
        ],
        [
          "Nov",
          78.99,
          9242
        ]
      ]
    },
    "fvExpreso": {
      "Último día operativo": [
        [
          "10 Dic",
          83.11,
          1534
        ],
        [
          "11 Dic",
          85.55,
          1207
        ],
        [
          "14 Dic",
          87.41,
          2654
        ],
        [
          "15 Dic",
          85.29,
          1676
        ],
        [
          "16 Dic",
          83.43,
          1418
        ],
        [
          "17 Dic",
          84.63,
          2291
        ],
        [
          "18 Dic",
          84.6,
          1690
        ],
        [
          "21 Dic",
          81.41,
          2077
        ],
        [
          "22 Dic",
          84.06,
          2080
        ],
        [
          "23 Dic",
          82.96,
          2201
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          82.25,
          16149
        ],
        [
          "Feb",
          82.81,
          14704
        ],
        [
          "Mar",
          81.31,
          15080
        ],
        [
          "Abr",
          81.63,
          13329
        ],
        [
          "May",
          82.33,
          14459
        ],
        [
          "Jun",
          84.92,
          16417
        ],
        [
          "Jul",
          85.36,
          16370
        ],
        [
          "Ago",
          85.79,
          15352
        ],
        [
          "Sep",
          88.54,
          15575
        ],
        [
          "Oct",
          89.09,
          17520
        ],
        [
          "Nov",
          87.25,
          5562
        ]
      ]
    }
  },
  "extraKpis": {
    "lt_clasico": {
      "latest": 3.13,
      "prev": 2.86,
      "delta": 0.27,
      "series": [
        [
          "Ago",
          2.65
        ],
        [
          "Sep",
          2.91
        ],
        [
          "Oct",
          2.89
        ],
        [
          "Nov",
          2.86
        ],
        [
          "Dic",
          3.13
        ]
      ]
    },
    "lt_expreso": {
      "latest": 2.49,
      "prev": 2.21,
      "delta": 0.28,
      "series": [
        [
          "Ago",
          2.3
        ],
        [
          "Sep",
          2.32
        ],
        [
          "Oct",
          2.26
        ],
        [
          "Nov",
          2.21
        ],
        [
          "Dic",
          2.49
        ]
      ]
    },
    "volumen_impuesto": {
      "mes_total": 2150757,
      "mes_prev": 2420411,
      "mes_delta_pct": -11.1,
      "mes_clasico": 1969174,
      "mes_expreso": 125977,
      "mes_nd": 55606,
      "mes_series": [
        [
          "Ene",
          2237403
        ],
        [
          "Feb",
          1999883
        ],
        [
          "Mar",
          2247458
        ],
        [
          "Abr",
          2134009
        ],
        [
          "May",
          2264757
        ],
        [
          "Jun",
          2311421
        ],
        [
          "Jul",
          2279349
        ],
        [
          "Ago",
          2223242
        ],
        [
          "Sep",
          2227372
        ],
        [
          "Oct",
          2351472
        ],
        [
          "Nov",
          2420411
        ],
        [
          "Dic",
          2150757
        ]
      ],
      "dia_op_nro": 15,
      "dia_total": 104957,
      "dia_prev": 124669,
      "dia_delta_pct": -15.8,
      "dia_clasico": 95527,
      "dia_expreso": 6542,
      "dia_nd": 2888,
      "dia_series": [
        [
          "Día 6",
          143822
        ],
        [
          "Día 7",
          136842
        ],
        [
          "Día 8",
          190569
        ],
        [
          "Día 9",
          143408
        ],
        [
          "Día 10",
          127423
        ],
        [
          "Día 11",
          113181
        ],
        [
          "Día 12",
          118613
        ],
        [
          "Día 13",
          177134
        ],
        [
          "Día 14",
          124669
        ],
        [
          "Día 15",
          104957
        ]
      ]
    }
  }
};