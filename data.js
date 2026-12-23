window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "23/12/2026 11:05 hs",
  "lastSyncMoment": "23/12/2026 17:16 hs",
  "lastUpdate": "23/12/2026 11:05 hs",
  "pureDayLabel": "Día Hábil Anterior (22/12/2026)",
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
      "totalVolume": 483769,
      "vencidos": 483769,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 483769,
        "paq_ar": 398616,
        "pas": 85153,
        "expreso": 23159
      },
      "sla_paqar": {
        "value": 95,
        "target": 95,
        "volume": 398616,
        "status": "ok",
        "delta": 0,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 96.55,
        "target": 95,
        "delta": 1.55,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 69.79,
        "target": 95,
        "volume": 23159,
        "status": "danger",
        "delta": -25.21
      },
      "fv_expreso": {
        "value": 84.72,
        "target": 90,
        "volume": 23159,
        "status": "danger",
        "delta": -5.28
      },
      "fv_paqar": {
        "value": 87.66,
        "target": 90,
        "volume": 169895,
        "status": "warning",
        "delta": -2.34
      },
      "sla_pas": {
        "value": 88.69,
        "target": 95,
        "volume": 85153,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 85153,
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
      "periodDetail": "22/12/2026 (Última jornada cerrada)",
      "totalVolume": 30931,
      "vencidos": 30931,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 30931,
        "paq_ar": 30927,
        "pas": 4,
        "expreso": 2080
      },
      "sla_paqar": {
        "value": 92.31,
        "target": 95,
        "volume": 30927,
        "status": "warning",
        "delta": -2.69,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 94.86,
        "target": 95,
        "delta": -0.14,
        "status": "warning"
      },
      "sla_expreso": {
        "value": 57.02,
        "target": 95,
        "volume": 2080,
        "status": "danger",
        "delta": -37.98
      },
      "fv_expreso": {
        "value": 84.82,
        "target": 90,
        "volume": 2080,
        "status": "danger",
        "delta": -5.18
      },
      "fv_paqar": {
        "value": 86.33,
        "target": 90,
        "volume": 24295,
        "status": "danger",
        "delta": -3.67
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 4,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 4,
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
          "value": 95.78,
          "target": 95,
          "delta": 0.78,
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
          "volume": 66624
        },
        "fv_paqar": {
          "value": 90.06,
          "target": 90,
          "delta": 0.06,
          "status": "ok",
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
          "volume": 66624
        },
        "sla_pas": {
          "value": 79.4,
          "target": 95,
          "delta": -15.6,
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
          "volume": 13178
        },
        "fv_pas": {
          "value": 73.91,
          "target": 90,
          "delta": -16.09,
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
          "volume": 13178
        },
        "sla_expreso": {
          "value": 64.62,
          "target": 95,
          "volume": 2971,
          "status": "danger",
          "delta": -30.38
        },
        "fv_expreso": {
          "value": 86.78,
          "target": 90,
          "volume": 2971,
          "status": "danger",
          "delta": -3.22
        },
        "volume": 79802,
        "q": {
          "total": 79802,
          "paq_ar": 66624,
          "pas": 13178,
          "expreso": 2971
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 94.52,
          "target": 95,
          "delta": -0.48,
          "status": "warning",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 96.12,
              "target": 95,
              "volume": 4299
            },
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
              "value": 94.94,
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
              "value": 95.06,
              "target": 95,
              "volume": 5530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 94.52,
              "target": 95,
              "volume": 5187
            }
          ],
          "volume": 5187
        },
        "fv_paqar": {
          "value": 89.74,
          "target": 90,
          "delta": -0.26,
          "status": "warning",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 91.08,
              "target": 90,
              "volume": 4299
            },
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
              "value": 90.34,
              "target": 90,
              "volume": 3916
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.11,
              "target": 90,
              "volume": 4563
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 90.86,
              "target": 90,
              "volume": 6885
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 89.01,
              "target": 90,
              "volume": 6576
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 89.59,
              "target": 90,
              "volume": 4955
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.55,
              "target": 90,
              "volume": 5530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 89.74,
              "target": 90,
              "volume": 5187
            }
          ],
          "volume": 5187
        },
        "sla_pas": {
          "value": 50,
          "target": 95,
          "delta": -45,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 80.62,
              "target": 95,
              "volume": 699
            },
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
              "value": 76.69,
              "target": 95,
              "volume": 557
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 75.05,
              "target": 95,
              "volume": 1095
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 82.27,
              "target": 95,
              "volume": 1151
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.84,
              "target": 95,
              "volume": 1160
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 71.03,
              "target": 95,
              "volume": 1048
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 75.19,
              "target": 95,
              "volume": 953
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 50,
              "target": 95,
              "volume": 4
            }
          ],
          "volume": 4
        },
        "fv_pas": {
          "value": 100,
          "target": 90,
          "delta": 10,
          "status": "ok",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 76,
              "target": 90,
              "volume": 699
            },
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
              "value": 76.97,
              "target": 90,
              "volume": 557
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 80.12,
              "target": 90,
              "volume": 1095
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 82.08,
              "target": 90,
              "volume": 1151
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 70.93,
              "target": 90,
              "volume": 1160
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 76.82,
              "target": 90,
              "volume": 1048
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 79.52,
              "target": 90,
              "volume": 953
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 100,
              "target": 90,
              "volume": 4
            }
          ],
          "volume": 4
        },
        "sla_expreso": {
          "value": 54.06,
          "target": 95,
          "volume": 283,
          "status": "danger",
          "delta": -40.94,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 84.03,
              "target": 95,
              "volume": 144
            },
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
              "value": 54.06,
              "target": 95,
              "volume": 283
            }
          ]
        },
        "fv_expreso": {
          "value": 88.79,
          "target": 90,
          "volume": 283,
          "status": "warning",
          "delta": -1.21,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 87.25,
              "target": 90,
              "volume": 144
            },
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
              "value": 84.52,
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
              "value": 89.06,
              "target": 90,
              "volume": 226
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 77.48,
              "target": 90,
              "volume": 263
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 88.79,
              "target": 90,
              "volume": 283
            }
          ]
        },
        "volume": 5191,
        "q": {
          "total": 5191,
          "paq_ar": 5187,
          "pas": 4,
          "expreso": 283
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
          "value": 92.92,
          "target": 95,
          "delta": -2.08,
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
          "volume": 78265
        },
        "fv_paqar": {
          "value": 87.81,
          "target": 90,
          "delta": -2.19,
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
          "volume": 78265
        },
        "sla_pas": {
          "value": 95.13,
          "target": 95,
          "delta": 0.13,
          "status": "ok",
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
          "volume": 21441
        },
        "fv_pas": {
          "value": 68.26,
          "target": 90,
          "delta": -21.74,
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
          "volume": 21441
        },
        "sla_expreso": {
          "value": 64.53,
          "target": 95,
          "volume": 4750,
          "status": "danger",
          "delta": -30.47
        },
        "fv_expreso": {
          "value": 89.06,
          "target": 90,
          "volume": 4750,
          "status": "warning",
          "delta": -0.94
        },
        "volume": 99706,
        "q": {
          "total": 99706,
          "paq_ar": 78265,
          "pas": 21441,
          "expreso": 4750
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 86.75,
          "target": 95,
          "delta": -8.25,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 95.64,
              "target": 95,
              "volume": 5230
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.04,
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
              "value": 90.61,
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
              "value": 85.39,
              "target": 95,
              "volume": 6448
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 86.75,
              "target": 95,
              "volume": 6028
            }
          ],
          "volume": 6028
        },
        "fv_paqar": {
          "value": 84.4,
          "target": 90,
          "delta": -5.6,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.81,
              "target": 90,
              "volume": 5230
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 88.99,
              "target": 90,
              "volume": 5474
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 88.14,
              "target": 90,
              "volume": 4881
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 88.89,
              "target": 90,
              "volume": 4722
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 87.86,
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
              "value": 88.17,
              "target": 90,
              "volume": 7954
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 88.05,
              "target": 90,
              "volume": 5522
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.88,
              "target": 90,
              "volume": 6448
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 84.4,
              "target": 90,
              "volume": 6028
            }
          ],
          "volume": 6028
        },
        "sla_pas": {
          "value": 94.68,
          "target": 95,
          "delta": -0.32,
          "status": "warning",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 94.32,
              "target": 95,
              "volume": 1755
            },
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
              "value": 95.23,
              "target": 95,
              "volume": 2145
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 95.99,
              "target": 95,
              "volume": 1989
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 91.53,
              "target": 95,
              "volume": 1854
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 82.67,
              "target": 95,
              "volume": 1384
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.21,
              "target": 95,
              "volume": 1047
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.98,
              "target": 95,
              "volume": 972
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": null,
              "target": 95,
              "volume": 0
            }
          ]
        },
        "fv_pas": {
          "value": 66.36,
          "target": 90,
          "delta": -23.64,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 68.45,
              "target": 90,
              "volume": 1755
            },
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
              "value": 72.07,
              "target": 90,
              "volume": 2145
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 70.74,
              "target": 90,
              "volume": 1989
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.75,
              "target": 90,
              "volume": 1854
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 71.79,
              "target": 90,
              "volume": 1384
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 64.64,
              "target": 90,
              "volume": 1047
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 68.54,
              "target": 90,
              "volume": 972
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": null,
              "target": 90,
              "volume": 0
            }
          ]
        },
        "sla_expreso": {
          "value": 49.75,
          "target": 95,
          "volume": 402,
          "status": "danger",
          "delta": -45.25,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 79.06,
              "target": 95,
              "volume": 277
            },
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
            }
          ]
        },
        "fv_expreso": {
          "value": 84.43,
          "target": 90,
          "volume": 402,
          "status": "danger",
          "delta": -5.57,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 89.68,
              "target": 90,
              "volume": 277
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 90.06,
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
              "value": 92.94,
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
              "value": 87.93,
              "target": 90,
              "volume": 458
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 90.85,
              "target": 90,
              "volume": 366
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 90.77,
              "target": 90,
              "volume": 461
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 84.43,
              "target": 90,
              "volume": 402
            }
          ]
        },
        "volume": 6028,
        "q": {
          "total": 6028,
          "paq_ar": 6028,
          "pas": 0,
          "expreso": 402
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
          "value": 94.75,
          "target": 95,
          "delta": -0.25,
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
          "volume": 73629
        },
        "fv_paqar": {
          "value": 86.78,
          "target": 90,
          "delta": -3.22,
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
          "volume": 73629
        },
        "sla_pas": {
          "value": 84.77,
          "target": 95,
          "delta": -10.23,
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
          "volume": 17710
        },
        "fv_pas": {
          "value": 63.08,
          "target": 90,
          "delta": -26.92,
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
          "volume": 17710
        },
        "sla_expreso": {
          "value": 63.9,
          "target": 95,
          "volume": 4011,
          "status": "danger",
          "delta": -31.1
        },
        "fv_expreso": {
          "value": 80.62,
          "target": 90,
          "volume": 4011,
          "status": "danger",
          "delta": -9.38
        },
        "volume": 91339,
        "q": {
          "total": 91339,
          "paq_ar": 73629,
          "pas": 17710,
          "expreso": 4011
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 92.94,
          "target": 95,
          "delta": -2.06,
          "status": "warning",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 97.52,
              "target": 95,
              "volume": 4638
            },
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
              "value": 93.59,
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
              "value": 93.15,
              "target": 95,
              "volume": 6088
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 92.94,
              "target": 95,
              "volume": 5924
            }
          ],
          "volume": 5924
        },
        "fv_paqar": {
          "value": 84.25,
          "target": 90,
          "delta": -5.75,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.22,
              "target": 90,
              "volume": 4638
            },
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
              "value": 88.23,
              "target": 90,
              "volume": 4278
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.37,
              "target": 90,
              "volume": 5714
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.41,
              "target": 90,
              "volume": 7059
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 86.62,
              "target": 90,
              "volume": 7252
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 83.53,
              "target": 90,
              "volume": 5701
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 82.22,
              "target": 90,
              "volume": 6088
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 84.25,
              "target": 90,
              "volume": 5924
            }
          ],
          "volume": 5924
        },
        "sla_pas": {
          "value": 89.44,
          "target": 95,
          "delta": -5.56,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 82.2,
              "target": 95,
              "volume": 1340
            },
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
              "value": 89.12,
              "target": 95,
              "volume": 1574
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 88.97,
              "target": 95,
              "volume": 711
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": null,
              "target": 95,
              "volume": 0
            }
          ]
        },
        "fv_pas": {
          "value": 60.06,
          "target": 90,
          "delta": -29.94,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 55.67,
              "target": 90,
              "volume": 1340
            },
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
              "value": 64.97,
              "target": 90,
              "volume": 1574
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 62.01,
              "target": 90,
              "volume": 711
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": null,
              "target": 90,
              "volume": 0
            }
          ]
        },
        "sla_expreso": {
          "value": 50.47,
          "target": 95,
          "volume": 430,
          "status": "danger",
          "delta": -44.53,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 78.57,
              "target": 95,
              "volume": 196
            },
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
              "value": 63.34,
              "target": 95,
              "volume": 341
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 50.47,
              "target": 95,
              "volume": 430
            }
          ]
        },
        "fv_expreso": {
          "value": 71.62,
          "target": 90,
          "volume": 430,
          "status": "danger",
          "delta": -18.38,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 87.9,
              "target": 90,
              "volume": 196
            },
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
              "value": 75,
              "target": 90,
              "volume": 278
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 78.23,
              "target": 90,
              "volume": 398
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 76.87,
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
              "value": 71.62,
              "target": 90,
              "volume": 430
            }
          ]
        },
        "volume": 5924,
        "q": {
          "total": 5924,
          "paq_ar": 5924,
          "pas": 0,
          "expreso": 430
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
          "value": 95.52,
          "target": 95,
          "delta": 0.52,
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
          "volume": 68348
        },
        "fv_paqar": {
          "value": 88.1,
          "target": 90,
          "delta": -1.9,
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
          "volume": 68348
        },
        "sla_pas": {
          "value": 90.63,
          "target": 95,
          "delta": -4.37,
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
          "volume": 15254
        },
        "fv_pas": {
          "value": 72.87,
          "target": 90,
          "delta": -17.13,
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
          "volume": 15254
        },
        "sla_expreso": {
          "value": 76.01,
          "target": 95,
          "volume": 3756,
          "status": "danger",
          "delta": -18.99
        },
        "fv_expreso": {
          "value": 85.95,
          "target": 90,
          "volume": 3756,
          "status": "danger",
          "delta": -4.05
        },
        "volume": 83602,
        "q": {
          "total": 83602,
          "paq_ar": 68348,
          "pas": 15254,
          "expreso": 3756
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 93.91,
          "target": 95,
          "delta": -1.09,
          "status": "warning",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 96.34,
              "target": 95,
              "volume": 4673
            },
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
              "value": 95.75,
              "target": 95,
              "volume": 7131
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 92.83,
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
              "value": 93.68,
              "target": 95,
              "volume": 5757
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 93.91,
              "target": 95,
              "volume": 5251
            }
          ],
          "volume": 5251
        },
        "fv_paqar": {
          "value": 89.41,
          "target": 90,
          "delta": -0.59,
          "status": "warning",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 89.38,
              "target": 90,
              "volume": 4673
            },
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
              "value": 88.83,
              "target": 90,
              "volume": 4128
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.06,
              "target": 90,
              "volume": 7131
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 86.04,
              "target": 90,
              "volume": 6793
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 85.96,
              "target": 90,
              "volume": 4851
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.92,
              "target": 90,
              "volume": 5757
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 89.41,
              "target": 90,
              "volume": 5251
            }
          ],
          "volume": 5251
        },
        "sla_pas": {
          "value": 93.91,
          "target": 95,
          "delta": -1.09,
          "status": "warning",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 86.29,
              "target": 95,
              "volume": 1260
            },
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
              "value": 90.57,
              "target": 95,
              "volume": 1302
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.2,
              "target": 95,
              "volume": 1099
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.39,
              "target": 95,
              "volume": 863
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 88.96,
              "target": 95,
              "volume": 1028
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.18,
              "target": 95,
              "volume": 1221
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 80.05,
              "target": 95,
              "volume": 1267
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": null,
              "target": 95,
              "volume": 0
            }
          ]
        },
        "fv_pas": {
          "value": 72.1,
          "target": 90,
          "delta": -17.9,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 74.73,
              "target": 90,
              "volume": 1260
            },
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
              "value": 65.45,
              "target": 90,
              "volume": 1302
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 82.95,
              "target": 90,
              "volume": 1099
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.79,
              "target": 90,
              "volume": 863
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 78.88,
              "target": 90,
              "volume": 1028
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 78.18,
              "target": 90,
              "volume": 1221
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 72.27,
              "target": 90,
              "volume": 1267
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": null,
              "target": 90,
              "volume": 0
            }
          ]
        },
        "sla_expreso": {
          "value": 64.49,
          "target": 95,
          "volume": 321,
          "status": "danger",
          "delta": -30.51,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 78.95,
              "target": 95,
              "volume": 209
            },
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
              "value": 76.02,
              "target": 95,
              "volume": 342
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 64.49,
              "target": 95,
              "volume": 321
            }
          ]
        },
        "fv_expreso": {
          "value": 92.75,
          "target": 90,
          "volume": 321,
          "status": "ok",
          "delta": 2.75,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 83.46,
              "target": 90,
              "volume": 209
            },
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
              "value": 85.99,
              "target": 90,
              "volume": 221
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 86.64,
              "target": 90,
              "volume": 377
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.62,
              "target": 90,
              "volume": 273
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 88.21,
              "target": 90,
              "volume": 342
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 92.75,
              "target": 90,
              "volume": 321
            }
          ]
        },
        "volume": 5251,
        "q": {
          "total": 5251,
          "paq_ar": 5251,
          "pas": 0,
          "expreso": 321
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
          "value": 95.7,
          "target": 95,
          "delta": 0.7,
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
          "volume": 81492
        },
        "fv_paqar": {
          "value": 87.51,
          "target": 90,
          "delta": -2.49,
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
          "volume": 81492
        },
        "sla_pas": {
          "value": 94.44,
          "target": 95,
          "delta": -0.56,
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
          "volume": 16783
        },
        "fv_pas": {
          "value": 67.35,
          "target": 90,
          "delta": -22.65,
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
          "volume": 16783
        },
        "sla_expreso": {
          "value": 77.78,
          "target": 95,
          "volume": 6626,
          "status": "danger",
          "delta": -17.22
        },
        "fv_expreso": {
          "value": 83.5,
          "target": 90,
          "volume": 6626,
          "status": "danger",
          "delta": -6.5
        },
        "volume": 98275,
        "q": {
          "total": 98275,
          "paq_ar": 81492,
          "pas": 16783,
          "expreso": 6626
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 92.49,
          "target": 95,
          "delta": -2.51,
          "status": "warning",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 98.17,
              "target": 95,
              "volume": 5298
            },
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
              "value": 94.33,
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
              "value": 94.24,
              "target": 95,
              "volume": 6530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 92.49,
              "target": 95,
              "volume": 6389
            }
          ],
          "volume": 6389
        },
        "fv_paqar": {
          "value": 85.93,
          "target": 90,
          "delta": -4.07,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.69,
              "target": 90,
              "volume": 5298
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.29,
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
              "value": 88.79,
              "target": 90,
              "volume": 4902
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.63,
              "target": 90,
              "volume": 5398
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.86,
              "target": 90,
              "volume": 7804
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 86.01,
              "target": 90,
              "volume": 8304
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 87.27,
              "target": 90,
              "volume": 5935
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.64,
              "target": 90,
              "volume": 6530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 85.93,
              "target": 90,
              "volume": 6389
            }
          ],
          "volume": 6389
        },
        "sla_pas": {
          "value": 93.38,
          "target": 95,
          "delta": -1.62,
          "status": "warning",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 94.67,
              "target": 95,
              "volume": 814
            },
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
              "volume": 1324
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 91.07,
              "target": 95,
              "volume": 1405
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 90.76,
              "target": 95,
              "volume": 1322
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 94.28,
              "target": 95,
              "volume": 1172
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.78,
              "target": 95,
              "volume": 1267
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.55,
              "target": 95,
              "volume": 1202
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": null,
              "target": 95,
              "volume": 0
            }
          ]
        },
        "fv_pas": {
          "value": 63.3,
          "target": 90,
          "delta": -26.7,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 67.77,
              "target": 90,
              "volume": 814
            },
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
              "value": 70.82,
              "target": 90,
              "volume": 1324
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 72.29,
              "target": 90,
              "volume": 1405
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 77.09,
              "target": 90,
              "volume": 1322
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 71.62,
              "target": 90,
              "volume": 1172
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 66.83,
              "target": 90,
              "volume": 1267
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 74.17,
              "target": 90,
              "volume": 1202
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": null,
              "target": 90,
              "volume": 0
            }
          ]
        },
        "sla_expreso": {
          "value": 63.97,
          "target": 95,
          "volume": 544,
          "status": "danger",
          "delta": -31.03,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 92.36,
              "target": 95,
              "volume": 406
            },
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
              "value": 81.71,
              "target": 95,
              "volume": 574
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 63.97,
              "target": 95,
              "volume": 544
            }
          ]
        },
        "fv_expreso": {
          "value": 88.05,
          "target": 90,
          "volume": 544,
          "status": "warning",
          "delta": -1.95,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 82.5,
              "target": 90,
              "volume": 406
            },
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
              "value": 87.32,
              "target": 90,
              "volume": 772
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 84.31,
              "target": 90,
              "volume": 469
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 81.6,
              "target": 90,
              "volume": 397
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.06,
              "target": 90,
              "volume": 639
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 83.52,
              "target": 90,
              "volume": 483
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 79.82,
              "target": 90,
              "volume": 574
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 88.05,
              "target": 90,
              "volume": 544
            }
          ]
        },
        "volume": 6389,
        "q": {
          "total": 6389,
          "paq_ar": 6389,
          "pas": 0,
          "expreso": 544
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
          "value": 96.23,
          "target": 95,
          "delta": 1.23,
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
          "volume": 30258
        },
        "fv_paqar": {
          "value": 83.9,
          "target": 90,
          "delta": -6.1,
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
          "volume": 30258
        },
        "sla_pas": {
          "value": 86.15,
          "target": 95,
          "delta": -8.85,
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
          "volume": 787
        },
        "fv_pas": {
          "value": 60.48,
          "target": 90,
          "delta": -29.52,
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
          "volume": 787
        },
        "sla_expreso": {
          "value": 57.89,
          "target": 95,
          "volume": 1045,
          "status": "danger",
          "delta": -37.11
        },
        "fv_expreso": {
          "value": 80.15,
          "target": 90,
          "volume": 1045,
          "status": "danger",
          "delta": -9.85
        },
        "volume": 31045,
        "q": {
          "total": 31045,
          "paq_ar": 30258,
          "pas": 787,
          "expreso": 1045
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.46,
          "target": 95,
          "delta": 1.46,
          "status": "ok",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 97.08,
              "target": 95,
              "volume": 2022
            },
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
              "value": 95.69,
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
              "value": 97.1,
              "target": 95,
              "volume": 2382
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 96.46,
              "target": 95,
              "volume": 2148
            }
          ],
          "volume": 2148
        },
        "fv_paqar": {
          "value": 81.39,
          "target": 90,
          "delta": -8.61,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 84.15,
              "target": 90,
              "volume": 2022
            },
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
              "value": 82.05,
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
              "value": 86.7,
              "target": 90,
              "volume": 3169
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 80.57,
              "target": 90,
              "volume": 2782
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 81.01,
              "target": 90,
              "volume": 2146
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 82.58,
              "target": 90,
              "volume": 2382
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 81.39,
              "target": 90,
              "volume": 2148
            }
          ],
          "volume": 2148
        },
        "sla_pas": {
          "value": 85,
          "target": 95,
          "delta": -10,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 94.29,
              "target": 95,
              "volume": 18
            },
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
              "value": 75.93,
              "target": 95,
              "volume": 60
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
              "value": 88.73,
              "target": 95,
              "volume": 78
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": null,
              "target": 95,
              "volume": 0
            }
          ]
        },
        "fv_pas": {
          "value": 75,
          "target": 90,
          "delta": -15,
          "status": "danger",
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 45.71,
              "target": 90,
              "volume": 18
            },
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
              "value": 56.17,
              "target": 90,
              "volume": 60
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
              "value": 45.97,
              "target": 90,
              "volume": 78
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": null,
              "target": 90,
              "volume": 0
            }
          ]
        },
        "sla_expreso": {
          "value": 61,
          "target": 95,
          "volume": 100,
          "status": "danger",
          "delta": -34,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 65.08,
              "target": 95,
              "volume": 63
            },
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
            }
          ]
        },
        "fv_expreso": {
          "value": 76.67,
          "target": 90,
          "volume": 100,
          "status": "danger",
          "delta": -13.33,
          "series": [
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 85.71,
              "target": 90,
              "volume": 63
            },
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
              "value": 82.35,
              "target": 90,
              "volume": 70
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 65.91,
              "target": 90,
              "volume": 96
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 76.67,
              "target": 90,
              "volume": 100
            }
          ]
        },
        "volume": 2148,
        "q": {
          "total": 2148,
          "paq_ar": 2148,
          "pas": 0,
          "expreso": 100
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
        [
          "9 Dic",
          96.8,
          26160
        ],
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
          93.39,
          39661
        ],
        [
          "18 Dic",
          93.23,
          29110
        ],
        [
          "21 Dic",
          92.54,
          32735
        ],
        [
          "22 Dic",
          92.31,
          30927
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
          "9 Dic",
          88.77,
          26160
        ],
        [
          "10 Dic",
          87.95,
          27935
        ],
        [
          "11 Dic",
          88.75,
          23940
        ],
        [
          "14 Dic",
          88.66,
          23668
        ],
        [
          "15 Dic",
          88.21,
          26538
        ],
        [
          "16 Dic",
          87.85,
          40054
        ],
        [
          "17 Dic",
          86.58,
          39661
        ],
        [
          "18 Dic",
          86.34,
          29110
        ],
        [
          "21 Dic",
          85.48,
          32735
        ],
        [
          "22 Dic",
          86.33,
          30927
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
          "9 Dic",
          90.98,
          5886
        ],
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
          90.92,
          6732
        ],
        [
          "15 Dic",
          84.53,
          6695
        ],
        [
          "16 Dic",
          86.37,
          6499
        ],
        [
          "17 Dic",
          89.8,
          6299
        ],
        [
          "18 Dic",
          86.6,
          6210
        ],
        [
          "21 Dic",
          90.22,
          5183
        ],
        [
          "22 Dic",
          50,
          4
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
          "9 Dic",
          67.87,
          5886
        ],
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
          67.99,
          6732
        ],
        [
          "15 Dic",
          70.65,
          6695
        ],
        [
          "16 Dic",
          68.73,
          6499
        ],
        [
          "17 Dic",
          68.2,
          6299
        ],
        [
          "18 Dic",
          69.31,
          6210
        ],
        [
          "21 Dic",
          69.9,
          5183
        ],
        [
          "22 Dic",
          100,
          4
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
          "9 Dic",
          83.01,
          1295
        ],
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
          67.02,
          2077
        ],
        [
          "22 Dic",
          57.02,
          2080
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
          "9 Dic",
          85.68,
          1295
        ],
        [
          "10 Dic",
          83.09,
          1534
        ],
        [
          "11 Dic",
          85.53,
          1207
        ],
        [
          "14 Dic",
          87.38,
          2654
        ],
        [
          "15 Dic",
          85.33,
          1676
        ],
        [
          "16 Dic",
          83.45,
          1418
        ],
        [
          "17 Dic",
          84.55,
          2291
        ],
        [
          "18 Dic",
          84.82,
          1690
        ],
        [
          "21 Dic",
          80.82,
          2077
        ],
        [
          "22 Dic",
          84.82,
          2080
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
      "mes_total": 2045800,
      "mes_prev": 2420411,
      "mes_delta_pct": -15.5,
      "mes_clasico": 1873647,
      "mes_expreso": 119435,
      "mes_nd": 52718,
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
          2045800
        ]
      ],
      "dia_op_nro": 14,
      "dia_total": 124669,
      "dia_prev": 177134,
      "dia_delta_pct": -29.6,
      "dia_clasico": 110699,
      "dia_expreso": 9849,
      "dia_nd": 4121,
      "dia_series": [
        [
          "Día 5",
          301556
        ],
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
        ]
      ]
    }
  }
};