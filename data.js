window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "01/12/2026 13:28 hs",
  "lastSyncMoment": "01/12/2026 23:22 hs",
  "lastUpdate": "01/12/2026 13:28 hs",
  "pureDayLabel": "Día Hábil Anterior (30/11/2026)",
  "monthLabel": "Mes en Curso Acumulado (Noviembre 2026)",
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
      "periodDetail": "Acumulado Noviembre 2026",
      "totalVolume": 522888,
      "vencidos": 522888,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 522888,
        "paq_ar": 428927,
        "pas": 93961,
        "expreso": 22950
      },
      "sla_paqar": {
        "value": 97.41,
        "target": 95,
        "volume": 428927,
        "status": "ok",
        "delta": 2.41,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 98.46,
        "target": 95,
        "status": "ok",
        "delta": 3.46
      },
      "sla_expreso": {
        "value": 80.46,
        "target": 95,
        "volume": 22950,
        "status": "danger",
        "delta": -14.54
      },
      "fv_expreso": {
        "value": 85.31,
        "target": 90,
        "volume": 22950,
        "status": "danger",
        "delta": -4.69
      },
      "fv_paqar": {
        "value": 88.73,
        "target": 90,
        "volume": 169895,
        "status": "warning",
        "delta": -1.27
      },
      "sla_pas": {
        "value": 88.69,
        "target": 95,
        "volume": 93961,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 93961,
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
      "periodDetail": "30/11/2026 (Última jornada cerrada)",
      "totalVolume": 28863,
      "vencidos": 28863,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 28863,
        "paq_ar": 20844,
        "pas": 8019,
        "expreso": 1262
      },
      "sla_paqar": {
        "value": 96.88,
        "target": 95,
        "volume": 20844,
        "status": "ok",
        "delta": 1.88,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 98.5,
        "target": 95,
        "status": "ok",
        "delta": 3.5
      },
      "sla_expreso": {
        "value": 77.58,
        "target": 95,
        "volume": 1262,
        "status": "danger",
        "delta": -17.42
      },
      "fv_expreso": {
        "value": 83.5,
        "target": 90,
        "volume": 1262,
        "status": "danger",
        "delta": -6.5
      },
      "fv_paqar": {
        "value": 88.55,
        "target": 90,
        "volume": 24295,
        "status": "warning",
        "delta": -1.45
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 8019,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 8019,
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
          "value": 97.01,
          "target": 95,
          "delta": 2.01,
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
          "volume": 70357
        },
        "fv_paqar": {
          "value": 89.98,
          "target": 90,
          "delta": -0.02,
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
          "volume": 70357
        },
        "sla_pas": {
          "value": 85.94,
          "target": 95,
          "delta": -9.06,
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
          "volume": 14250
        },
        "fv_pas": {
          "value": 68.78,
          "target": 90,
          "delta": -21.22,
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
          "volume": 14250
        },
        "sla_expreso": {
          "value": 69.65,
          "target": 95,
          "volume": 2807,
          "status": "danger",
          "delta": -25.35
        },
        "fv_expreso": {
          "value": 87.41,
          "target": 90,
          "volume": 2807,
          "status": "warning",
          "delta": -2.59
        },
        "volume": 84607,
        "q": {
          "total": 84607,
          "paq_ar": 70357,
          "pas": 14250,
          "expreso": 2807
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.19,
          "target": 95,
          "delta": 2.19,
          "status": "ok",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 97.4,
              "target": 95,
              "volume": 3808
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 96.58,
              "target": 95,
              "volume": 4069
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.66,
              "target": 95,
              "volume": 5253
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.55,
              "target": 95,
              "volume": 6496
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 96.77,
              "target": 95,
              "volume": 4799
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 96.99,
              "target": 95,
              "volume": 4352
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 96.62,
              "target": 95,
              "volume": 4108
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 95.91,
              "target": 95,
              "volume": 3348
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 96.33,
              "target": 95,
              "volume": 3105
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 97.19,
              "target": 95,
              "volume": 3485
            }
          ],
          "volume": 3485
        },
        "fv_paqar": {
          "value": 89.56,
          "target": 90,
          "delta": -0.44,
          "status": "warning",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 88.26,
              "target": 90,
              "volume": 3808
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 89.57,
              "target": 90,
              "volume": 4069
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 90.89,
              "target": 90,
              "volume": 5253
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 90.01,
              "target": 90,
              "volume": 6496
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 90.45,
              "target": 90,
              "volume": 4799
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 89.05,
              "target": 90,
              "volume": 4352
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.41,
              "target": 90,
              "volume": 4108
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 90.17,
              "target": 90,
              "volume": 3348
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 89.01,
              "target": 90,
              "volume": 3105
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 89.56,
              "target": 90,
              "volume": 3485
            }
          ],
          "volume": 3485
        },
        "sla_pas": {
          "value": 88.71,
          "target": 95,
          "delta": -6.29,
          "status": "danger",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 66.95,
              "target": 95,
              "volume": 348
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 68.19,
              "target": 95,
              "volume": 622
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 87.94,
              "target": 95,
              "volume": 876
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 88.1,
              "target": 95,
              "volume": 825
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.5,
              "target": 95,
              "volume": 789
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 81.27,
              "target": 95,
              "volume": 788
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 92.23,
              "target": 95,
              "volume": 745
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.78,
              "target": 95,
              "volume": 949
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 89.1,
              "target": 95,
              "volume": 1131
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 85.92,
              "target": 95,
              "volume": 1409
            }
          ],
          "volume": 1409
        },
        "fv_pas": {
          "value": 65.22,
          "target": 90,
          "delta": -24.78,
          "status": "danger",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 75.64,
              "target": 90,
              "volume": 348
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 73.45,
              "target": 90,
              "volume": 622
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 81.13,
              "target": 90,
              "volume": 876
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 76.44,
              "target": 90,
              "volume": 825
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 75.82,
              "target": 90,
              "volume": 789
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 75.61,
              "target": 90,
              "volume": 788
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 65.14,
              "target": 90,
              "volume": 745
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 82.66,
              "target": 90,
              "volume": 949
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 69.5,
              "target": 90,
              "volume": 1131
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 73.43,
              "target": 90,
              "volume": 1409
            }
          ],
          "volume": 1409
        },
        "sla_expreso": {
          "value": 68.79,
          "target": 95,
          "volume": 157,
          "status": "danger",
          "delta": -26.21,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 79.64,
              "target": 95,
              "volume": 167
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 78.72,
              "target": 95,
              "volume": 235
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 69.57,
              "target": 95,
              "volume": 161
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 69.42,
              "target": 95,
              "volume": 206
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 67.11,
              "target": 95,
              "volume": 149
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 66.94,
              "target": 95,
              "volume": 124
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 62.32,
              "target": 95,
              "volume": 138
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 53.6,
              "target": 95,
              "volume": 125
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 67.84,
              "target": 95,
              "volume": 199
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 68.79,
              "target": 95,
              "volume": 157
            }
          ]
        },
        "fv_expreso": {
          "value": 84.93,
          "target": 90,
          "volume": 157,
          "status": "danger",
          "delta": -5.07,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 85.05,
              "target": 90,
              "volume": 167
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 85.19,
              "target": 90,
              "volume": 235
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 93.07,
              "target": 90,
              "volume": 161
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 88.57,
              "target": 90,
              "volume": 206
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 86.46,
              "target": 90,
              "volume": 149
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 87.32,
              "target": 90,
              "volume": 124
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 85.06,
              "target": 90,
              "volume": 138
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 82.43,
              "target": 90,
              "volume": 125
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 87.5,
              "target": 90,
              "volume": 199
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 84.93,
              "target": 90,
              "volume": 157
            }
          ]
        },
        "volume": 4894,
        "q": {
          "total": 4894,
          "paq_ar": 3485,
          "pas": 1409,
          "expreso": 157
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
          "value": 97.15,
          "target": 95,
          "delta": 2.15,
          "status": "ok",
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
          "volume": 84609
        },
        "fv_paqar": {
          "value": 89.03,
          "target": 90,
          "delta": -0.97,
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
          "volume": 84609
        },
        "sla_pas": {
          "value": 96.97,
          "target": 95,
          "delta": 1.97,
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
          "volume": 25282
        },
        "fv_pas": {
          "value": 64.89,
          "target": 90,
          "delta": -25.11,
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
          "volume": 25282
        },
        "sla_expreso": {
          "value": 81.49,
          "target": 95,
          "volume": 4753,
          "status": "danger",
          "delta": -13.51
        },
        "fv_expreso": {
          "value": 89.94,
          "target": 90,
          "volume": 4753,
          "status": "warning",
          "delta": -0.06
        },
        "volume": 109891,
        "q": {
          "total": 109891,
          "paq_ar": 84609,
          "pas": 25282,
          "expreso": 4753
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.66,
          "target": 95,
          "delta": 1.66,
          "status": "ok",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 97.34,
              "target": 95,
              "volume": 4543
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 97.28,
              "target": 95,
              "volume": 5365
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.4,
              "target": 95,
              "volume": 5306
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.68,
              "target": 95,
              "volume": 8106
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.08,
              "target": 95,
              "volume": 5933
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 96.72,
              "target": 95,
              "volume": 4993
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 97.49,
              "target": 95,
              "volume": 4905
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 97.77,
              "target": 95,
              "volume": 4169
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 96.02,
              "target": 95,
              "volume": 3795
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 96.66,
              "target": 95,
              "volume": 3835
            }
          ],
          "volume": 3835
        },
        "fv_paqar": {
          "value": 88.49,
          "target": 90,
          "delta": -1.51,
          "status": "warning",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 89.1,
              "target": 90,
              "volume": 4543
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 86.99,
              "target": 90,
              "volume": 5365
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 89.06,
              "target": 90,
              "volume": 5306
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.04,
              "target": 90,
              "volume": 8106
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.7,
              "target": 90,
              "volume": 5933
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.97,
              "target": 90,
              "volume": 4993
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 89.31,
              "target": 90,
              "volume": 4905
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.67,
              "target": 90,
              "volume": 4169
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 90.16,
              "target": 90,
              "volume": 3795
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.49,
              "target": 90,
              "volume": 3835
            }
          ],
          "volume": 3835
        },
        "sla_pas": {
          "value": 95.97,
          "target": 95,
          "delta": 0.97,
          "status": "ok",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 96.48,
              "target": 95,
              "volume": 1420
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 91.52,
              "target": 95,
              "volume": 1330
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 93.53,
              "target": 95,
              "volume": 1486
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 87.09,
              "target": 95,
              "volume": 1736
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 99.06,
              "target": 95,
              "volume": 1617
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 94.74,
              "target": 95,
              "volume": 1298
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 98.52,
              "target": 95,
              "volume": 1814
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 93.04,
              "target": 95,
              "volume": 1482
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 94.39,
              "target": 95,
              "volume": 2149
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 94.32,
              "target": 95,
              "volume": 1785
            }
          ],
          "volume": 1785
        },
        "fv_pas": {
          "value": 65.49,
          "target": 90,
          "delta": -24.51,
          "status": "danger",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 75.1,
              "target": 90,
              "volume": 1420
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 68.82,
              "target": 90,
              "volume": 1330
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 71.3,
              "target": 90,
              "volume": 1486
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 68.56,
              "target": 90,
              "volume": 1736
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 69.5,
              "target": 90,
              "volume": 1617
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 70,
              "target": 90,
              "volume": 1298
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 63.99,
              "target": 90,
              "volume": 1814
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 77.09,
              "target": 90,
              "volume": 1482
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 66.39,
              "target": 90,
              "volume": 2149
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 59.76,
              "target": 90,
              "volume": 1785
            }
          ],
          "volume": 1785
        },
        "sla_expreso": {
          "value": 80.31,
          "target": 95,
          "volume": 259,
          "status": "danger",
          "delta": -14.69,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 83.38,
              "target": 95,
              "volume": 331
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 85.81,
              "target": 95,
              "volume": 437
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 84.05,
              "target": 95,
              "volume": 257
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.34,
              "target": 95,
              "volume": 347
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 81.97,
              "target": 95,
              "volume": 233
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 76.92,
              "target": 95,
              "volume": 208
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 77.25,
              "target": 95,
              "volume": 211
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 78.44,
              "target": 95,
              "volume": 167
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 86.4,
              "target": 95,
              "volume": 353
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 80.31,
              "target": 95,
              "volume": 259
            }
          ]
        },
        "fv_expreso": {
          "value": 88.99,
          "target": 90,
          "volume": 259,
          "status": "warning",
          "delta": -1.01,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 90.28,
              "target": 90,
              "volume": 331
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 90.53,
              "target": 90,
              "volume": 437
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 94.74,
              "target": 90,
              "volume": 257
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 93.1,
              "target": 90,
              "volume": 347
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.28,
              "target": 90,
              "volume": 233
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.35,
              "target": 90,
              "volume": 208
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 89.44,
              "target": 90,
              "volume": 211
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 84.04,
              "target": 90,
              "volume": 167
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 87.63,
              "target": 90,
              "volume": 353
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.99,
              "target": 90,
              "volume": 259
            }
          ]
        },
        "volume": 5620,
        "q": {
          "total": 5620,
          "paq_ar": 3835,
          "pas": 1785,
          "expreso": 259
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
          "value": 97.51,
          "target": 95,
          "delta": 2.51,
          "status": "ok",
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
          "volume": 75384
        },
        "fv_paqar": {
          "value": 87.97,
          "target": 90,
          "delta": -2.03,
          "status": "warning",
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
          "volume": 75384
        },
        "sla_pas": {
          "value": 82.91,
          "target": 95,
          "delta": -12.09,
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
          "volume": 19527
        },
        "fv_pas": {
          "value": 60.16,
          "target": 90,
          "delta": -29.84,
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
          "volume": 19527
        },
        "sla_expreso": {
          "value": 75.43,
          "target": 95,
          "volume": 3663,
          "status": "danger",
          "delta": -19.57
        },
        "fv_expreso": {
          "value": 82.06,
          "target": 90,
          "volume": 3663,
          "status": "danger",
          "delta": -7.94
        },
        "volume": 94911,
        "q": {
          "total": 94911,
          "paq_ar": 75384,
          "pas": 19527,
          "expreso": 3663
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.67,
          "target": 95,
          "delta": 1.67,
          "status": "ok",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 97.97,
              "target": 95,
              "volume": 4098
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 97.22,
              "target": 95,
              "volume": 4423
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.94,
              "target": 95,
              "volume": 5726
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.72,
              "target": 95,
              "volume": 6618
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 98.24,
              "target": 95,
              "volume": 5401
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.96,
              "target": 95,
              "volume": 4373
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 96.83,
              "target": 95,
              "volume": 4417
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 96.75,
              "target": 95,
              "volume": 3605
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 97.17,
              "target": 95,
              "volume": 3465
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 96.67,
              "target": 95,
              "volume": 4115
            }
          ],
          "volume": 4115
        },
        "fv_paqar": {
          "value": 86.35,
          "target": 90,
          "delta": -3.65,
          "status": "danger",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 88,
              "target": 90,
              "volume": 4098
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 86.2,
              "target": 90,
              "volume": 4423
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 87.86,
              "target": 90,
              "volume": 5726
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 87.88,
              "target": 90,
              "volume": 6618
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.62,
              "target": 90,
              "volume": 5401
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 87.69,
              "target": 90,
              "volume": 4373
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 87.22,
              "target": 90,
              "volume": 4417
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.18,
              "target": 90,
              "volume": 3605
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 87.86,
              "target": 90,
              "volume": 3465
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 86.35,
              "target": 90,
              "volume": 4115
            }
          ],
          "volume": 4115
        },
        "sla_pas": {
          "value": 92.17,
          "target": 95,
          "delta": -2.83,
          "status": "warning",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 72.73,
              "target": 95,
              "volume": 569
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 84.31,
              "target": 95,
              "volume": 132
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 79.96,
              "target": 95,
              "volume": 807
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 83.91,
              "target": 95,
              "volume": 1422
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 76.11,
              "target": 95,
              "volume": 1406
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 76.93,
              "target": 95,
              "volume": 1221
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 78.06,
              "target": 95,
              "volume": 1202
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 82.05,
              "target": 95,
              "volume": 741
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 89.47,
              "target": 95,
              "volume": 1183
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 77.94,
              "target": 95,
              "volume": 2144
            }
          ],
          "volume": 2144
        },
        "fv_pas": {
          "value": 57.56,
          "target": 90,
          "delta": -32.44,
          "status": "danger",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 62.38,
              "target": 90,
              "volume": 569
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 59.89,
              "target": 90,
              "volume": 132
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 65.27,
              "target": 90,
              "volume": 807
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 64.27,
              "target": 90,
              "volume": 1422
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 59.91,
              "target": 90,
              "volume": 1406
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 66.86,
              "target": 90,
              "volume": 1221
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 69.17,
              "target": 90,
              "volume": 1202
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 67.85,
              "target": 90,
              "volume": 741
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 71.95,
              "target": 90,
              "volume": 1183
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 65.85,
              "target": 90,
              "volume": 2144
            }
          ],
          "volume": 2144
        },
        "sla_expreso": {
          "value": 80.9,
          "target": 95,
          "volume": 199,
          "status": "danger",
          "delta": -14.1,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 78.54,
              "target": 95,
              "volume": 233
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 76.07,
              "target": 95,
              "volume": 305
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 69.27,
              "target": 95,
              "volume": 192
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 78.3,
              "target": 95,
              "volume": 235
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 80.92,
              "target": 95,
              "volume": 173
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 82.05,
              "target": 95,
              "volume": 156
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 69.52,
              "target": 95,
              "volume": 210
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 66.67,
              "target": 95,
              "volume": 165
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 83.75,
              "target": 95,
              "volume": 283
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 80.9,
              "target": 95,
              "volume": 199
            }
          ]
        },
        "fv_expreso": {
          "value": 83.51,
          "target": 90,
          "volume": 199,
          "status": "danger",
          "delta": -6.49,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 85.26,
              "target": 90,
              "volume": 233
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 76.67,
              "target": 90,
              "volume": 305
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 77.39,
              "target": 90,
              "volume": 192
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 83.33,
              "target": 90,
              "volume": 235
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 79.82,
              "target": 90,
              "volume": 173
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 80.61,
              "target": 90,
              "volume": 156
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 80.27,
              "target": 90,
              "volume": 210
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 74.44,
              "target": 90,
              "volume": 165
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 82.09,
              "target": 90,
              "volume": 283
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 83.51,
              "target": 90,
              "volume": 199
            }
          ]
        },
        "volume": 6259,
        "q": {
          "total": 6259,
          "paq_ar": 4115,
          "pas": 2144,
          "expreso": 199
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
          "value": 97.66,
          "target": 95,
          "delta": 2.66,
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
          "volume": 74286
        },
        "fv_paqar": {
          "value": 89.69,
          "target": 90,
          "delta": -0.31,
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
          "volume": 74286
        },
        "sla_pas": {
          "value": 92.72,
          "target": 95,
          "delta": -2.28,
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
          "volume": 16415
        },
        "fv_pas": {
          "value": 69.84,
          "target": 90,
          "delta": -20.16,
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
          "volume": 16415
        },
        "sla_expreso": {
          "value": 83.89,
          "target": 95,
          "volume": 3767,
          "status": "danger",
          "delta": -11.11
        },
        "fv_expreso": {
          "value": 86.46,
          "target": 90,
          "volume": 3767,
          "status": "danger",
          "delta": -3.54
        },
        "volume": 90701,
        "q": {
          "total": 90701,
          "paq_ar": 74286,
          "pas": 16415,
          "expreso": 3767
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.53,
          "target": 95,
          "delta": 1.53,
          "status": "ok",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 98.03,
              "target": 95,
              "volume": 4017
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 97.21,
              "target": 95,
              "volume": 4368
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.49,
              "target": 95,
              "volume": 5060
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.9,
              "target": 95,
              "volume": 6720
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.3,
              "target": 95,
              "volume": 4924
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.09,
              "target": 95,
              "volume": 4598
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 98.48,
              "target": 95,
              "volume": 4342
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 97.59,
              "target": 95,
              "volume": 3654
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 97.43,
              "target": 95,
              "volume": 3466
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 96.53,
              "target": 95,
              "volume": 3461
            }
          ],
          "volume": 3461
        },
        "fv_paqar": {
          "value": 91.23,
          "target": 90,
          "delta": 1.23,
          "status": "ok",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 90.39,
              "target": 90,
              "volume": 4017
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 87.85,
              "target": 90,
              "volume": 4368
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 88.82,
              "target": 90,
              "volume": 5060
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.76,
              "target": 90,
              "volume": 6720
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 89.24,
              "target": 90,
              "volume": 4924
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 89.93,
              "target": 90,
              "volume": 4598
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 90.15,
              "target": 90,
              "volume": 4342
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 89.73,
              "target": 90,
              "volume": 3654
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 89.65,
              "target": 90,
              "volume": 3466
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 91.23,
              "target": 90,
              "volume": 3461
            }
          ],
          "volume": 3461
        },
        "sla_pas": {
          "value": 96.51,
          "target": 95,
          "delta": 1.51,
          "status": "ok",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 85.24,
              "target": 95,
              "volume": 493
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 93.39,
              "target": 95,
              "volume": 577
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.33,
              "target": 95,
              "volume": 930
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 85.62,
              "target": 95,
              "volume": 1189
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 93.97,
              "target": 95,
              "volume": 1219
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.71,
              "target": 95,
              "volume": 1103
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 91.26,
              "target": 95,
              "volume": 852
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 81.14,
              "target": 95,
              "volume": 614
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 91.33,
              "target": 95,
              "volume": 1192
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.51,
              "target": 95,
              "volume": 1663
            }
          ],
          "volume": 1663
        },
        "fv_pas": {
          "value": 67.65,
          "target": 90,
          "delta": -22.35,
          "status": "danger",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 72.39,
              "target": 90,
              "volume": 493
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 75.6,
              "target": 90,
              "volume": 577
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 66.12,
              "target": 90,
              "volume": 930
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 75.51,
              "target": 90,
              "volume": 1189
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 75.19,
              "target": 90,
              "volume": 1219
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 72.41,
              "target": 90,
              "volume": 1103
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 66.68,
              "target": 90,
              "volume": 852
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 72.53,
              "target": 90,
              "volume": 614
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 76.72,
              "target": 90,
              "volume": 1192
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 71.67,
              "target": 90,
              "volume": 1663
            }
          ],
          "volume": 1663
        },
        "sla_expreso": {
          "value": 76.56,
          "target": 95,
          "volume": 209,
          "status": "danger",
          "delta": -18.44,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 89.81,
              "target": 95,
              "volume": 265
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 86.58,
              "target": 95,
              "volume": 298
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 77.9,
              "target": 95,
              "volume": 181
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 85.45,
              "target": 95,
              "volume": 275
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 84.02,
              "target": 95,
              "volume": 169
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 86.62,
              "target": 95,
              "volume": 157
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.95,
              "target": 95,
              "volume": 181
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 82.25,
              "target": 95,
              "volume": 169
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 85.58,
              "target": 95,
              "volume": 326
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 76.56,
              "target": 95,
              "volume": 209
            }
          ]
        },
        "fv_expreso": {
          "value": 87.61,
          "target": 90,
          "volume": 209,
          "status": "warning",
          "delta": -2.39,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 88.04,
              "target": 90,
              "volume": 265
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 83.9,
              "target": 90,
              "volume": 298
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 86.21,
              "target": 90,
              "volume": 181
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.8,
              "target": 90,
              "volume": 275
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 83.33,
              "target": 90,
              "volume": 169
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 83.67,
              "target": 90,
              "volume": 157
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 86.78,
              "target": 90,
              "volume": 181
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 91.59,
              "target": 90,
              "volume": 169
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 89.69,
              "target": 90,
              "volume": 326
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 87.61,
              "target": 90,
              "volume": 209
            }
          ]
        },
        "volume": 5124,
        "q": {
          "total": 5124,
          "paq_ar": 3461,
          "pas": 1663,
          "expreso": 209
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
          "value": 97.86,
          "target": 95,
          "delta": 2.86,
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
          "volume": 90945
        },
        "fv_paqar": {
          "value": 88.71,
          "target": 90,
          "delta": -1.29,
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
          "volume": 90945
        },
        "sla_pas": {
          "value": 96.49,
          "target": 95,
          "delta": 1.49,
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
          "volume": 17728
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
          "volume": 17728
        },
        "sla_expreso": {
          "value": 87.42,
          "target": 95,
          "volume": 7026,
          "status": "danger",
          "delta": -7.58
        },
        "fv_expreso": {
          "value": 83.7,
          "target": 90,
          "volume": 7026,
          "status": "danger",
          "delta": -6.3
        },
        "volume": 108673,
        "q": {
          "total": 108673,
          "paq_ar": 90945,
          "pas": 17728,
          "expreso": 7026
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.23,
          "target": 95,
          "delta": 2.23,
          "status": "ok",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 98.15,
              "target": 95,
              "volume": 4867
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 96.36,
              "target": 95,
              "volume": 5527
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.32,
              "target": 95,
              "volume": 6129
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 98.27,
              "target": 95,
              "volume": 8314
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.89,
              "target": 95,
              "volume": 7100
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.62,
              "target": 95,
              "volume": 5593
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 97.57,
              "target": 95,
              "volume": 5422
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 98.35,
              "target": 95,
              "volume": 4433
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 97.57,
              "target": 95,
              "volume": 4277
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 97.23,
              "target": 95,
              "volume": 4440
            }
          ],
          "volume": 4440
        },
        "fv_paqar": {
          "value": 88.56,
          "target": 90,
          "delta": -1.44,
          "status": "warning",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 87.24,
              "target": 90,
              "volume": 4867
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 88.51,
              "target": 90,
              "volume": 5527
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 86.83,
              "target": 90,
              "volume": 6129
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 87.42,
              "target": 90,
              "volume": 8314
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.85,
              "target": 90,
              "volume": 7100
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 90.14,
              "target": 90,
              "volume": 5593
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.45,
              "target": 90,
              "volume": 5422
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 87.94,
              "target": 90,
              "volume": 4433
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.17,
              "target": 90,
              "volume": 4277
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.56,
              "target": 90,
              "volume": 4440
            }
          ],
          "volume": 4440
        },
        "sla_pas": {
          "value": 95.7,
          "target": 95,
          "delta": 0.7,
          "status": "ok",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 94.43,
              "target": 95,
              "volume": 560
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 90.59,
              "target": 95,
              "volume": 815
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 98.29,
              "target": 95,
              "volume": 1120
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 96.68,
              "target": 95,
              "volume": 1395
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 96.36,
              "target": 95,
              "volume": 1207
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 85.89,
              "target": 95,
              "volume": 1147
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 92.87,
              "target": 95,
              "volume": 1109
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 93.79,
              "target": 95,
              "volume": 1293
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 93.29,
              "target": 95,
              "volume": 1483
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 93.7,
              "target": 95,
              "volume": 954
            }
          ],
          "volume": 954
        },
        "fv_pas": {
          "value": 62.68,
          "target": 90,
          "delta": -27.32,
          "status": "danger",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 70.18,
              "target": 90,
              "volume": 560
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 70.93,
              "target": 90,
              "volume": 815
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 74.28,
              "target": 90,
              "volume": 1120
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 71.17,
              "target": 90,
              "volume": 1395
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 64.2,
              "target": 90,
              "volume": 1207
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 62.12,
              "target": 90,
              "volume": 1147
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 68.9,
              "target": 90,
              "volume": 1109
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 66.04,
              "target": 90,
              "volume": 1293
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 65.78,
              "target": 90,
              "volume": 1483
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 72.95,
              "target": 90,
              "volume": 954
            }
          ],
          "volume": 954
        },
        "sla_expreso": {
          "value": 80.05,
          "target": 95,
          "volume": 381,
          "status": "danger",
          "delta": -14.95,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 87.61,
              "target": 95,
              "volume": 460
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 79.43,
              "target": 95,
              "volume": 671
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 89.24,
              "target": 95,
              "volume": 381
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 88.66,
              "target": 95,
              "volume": 485
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.32,
              "target": 95,
              "volume": 411
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 86.43,
              "target": 95,
              "volume": 339
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 90.17,
              "target": 95,
              "volume": 356
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 91.99,
              "target": 95,
              "volume": 312
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 90.42,
              "target": 95,
              "volume": 543
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 80.05,
              "target": 95,
              "volume": 381
            }
          ]
        },
        "fv_expreso": {
          "value": 77.05,
          "target": 90,
          "volume": 381,
          "status": "danger",
          "delta": -12.95,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 82.72,
              "target": 90,
              "volume": 460
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 85.89,
              "target": 90,
              "volume": 671
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 67.7,
              "target": 90,
              "volume": 381
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 71.53,
              "target": 90,
              "volume": 485
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 74.09,
              "target": 90,
              "volume": 411
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 84.36,
              "target": 90,
              "volume": 339
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 83.26,
              "target": 90,
              "volume": 356
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.44,
              "target": 90,
              "volume": 312
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 85.76,
              "target": 90,
              "volume": 543
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 77.05,
              "target": 90,
              "volume": 381
            }
          ]
        },
        "volume": 5394,
        "q": {
          "total": 5394,
          "paq_ar": 4440,
          "pas": 954,
          "expreso": 381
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
          "value": 96.99,
          "target": 95,
          "delta": 1.99,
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
          "volume": 33346
        },
        "fv_paqar": {
          "value": 85.21,
          "target": 90,
          "delta": -4.79,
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
          "volume": 33346
        },
        "sla_pas": {
          "value": 76.28,
          "target": 95,
          "delta": -18.72,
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
          "volume": 759
        },
        "fv_pas": {
          "value": 66.53,
          "target": 90,
          "delta": -23.47,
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
          "volume": 759
        },
        "sla_expreso": {
          "value": 61.24,
          "target": 95,
          "volume": 934,
          "status": "danger",
          "delta": -33.76
        },
        "fv_expreso": {
          "value": 75.55,
          "target": 90,
          "volume": 934,
          "status": "danger",
          "delta": -14.45
        },
        "volume": 34105,
        "q": {
          "total": 34105,
          "paq_ar": 33346,
          "pas": 759,
          "expreso": 934
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.02,
          "target": 95,
          "delta": 2.02,
          "status": "ok",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 95.96,
              "target": 95,
              "volume": 1756
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 96.92,
              "target": 95,
              "volume": 2239
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 96.69,
              "target": 95,
              "volume": 2082
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.9,
              "target": 95,
              "volume": 1807
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.74,
              "target": 95,
              "volume": 1773
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.26,
              "target": 95,
              "volume": 2045
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 97.71,
              "target": 95,
              "volume": 1965
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 97.08,
              "target": 95,
              "volume": 1711
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 96.55,
              "target": 95,
              "volume": 1420
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 97.02,
              "target": 95,
              "volume": 1508
            }
          ],
          "volume": 1508
        },
        "fv_paqar": {
          "value": 85.78,
          "target": 90,
          "delta": -4.22,
          "status": "danger",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 85.36,
              "target": 90,
              "volume": 1756
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 81.62,
              "target": 90,
              "volume": 2239
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 81.13,
              "target": 90,
              "volume": 2082
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 83.27,
              "target": 90,
              "volume": 1807
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 82.35,
              "target": 90,
              "volume": 1773
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 86.12,
              "target": 90,
              "volume": 2045
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 86.2,
              "target": 90,
              "volume": 1965
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 87.43,
              "target": 90,
              "volume": 1711
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 85.48,
              "target": 90,
              "volume": 1420
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 85.78,
              "target": 90,
              "volume": 1508
            }
          ],
          "volume": 1508
        },
        "sla_pas": {
          "value": 93.75,
          "target": 95,
          "delta": -1.25,
          "status": "warning",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 66.67,
              "target": 95,
              "volume": 12
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 53.97,
              "target": 95,
              "volume": 24
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 71.53,
              "target": 95,
              "volume": 34
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 95.4,
              "target": 95,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 81.24,
              "target": 95,
              "volume": 50
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 76.67,
              "target": 95,
              "volume": 24
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 63.1,
              "target": 95,
              "volume": 25
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 76.39,
              "target": 95,
              "volume": 44
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 96.88,
              "target": 95,
              "volume": 62
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.1,
              "target": 95,
              "volume": 64
            }
          ],
          "volume": 64
        },
        "fv_pas": {
          "value": 71.87,
          "target": 90,
          "delta": -18.13,
          "status": "danger",
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 72,
              "target": 90,
              "volume": 12
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 48.81,
              "target": 90,
              "volume": 24
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 52.24,
              "target": 90,
              "volume": 34
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 54.26,
              "target": 90,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 62.33,
              "target": 90,
              "volume": 50
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 49,
              "target": 90,
              "volume": 24
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 60.24,
              "target": 90,
              "volume": 25
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 69.93,
              "target": 90,
              "volume": 44
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 64.29,
              "target": 90,
              "volume": 62
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 58.09,
              "target": 90,
              "volume": 64
            }
          ],
          "volume": 64
        },
        "sla_expreso": {
          "value": 64.91,
          "target": 95,
          "volume": 57,
          "status": "danger",
          "delta": -30.09,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 62.71,
              "target": 95,
              "volume": 59
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 59.38,
              "target": 95,
              "volume": 64
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 66.04,
              "target": 95,
              "volume": 53
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 68.09,
              "target": 95,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 69.05,
              "target": 95,
              "volume": 42
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 65.79,
              "target": 95,
              "volume": 38
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 50,
              "target": 95,
              "volume": 44
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 54,
              "target": 95,
              "volume": 50
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 61.43,
              "target": 95,
              "volume": 70
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 64.91,
              "target": 95,
              "volume": 57
            }
          ]
        },
        "fv_expreso": {
          "value": 84.21,
          "target": 90,
          "volume": 57,
          "status": "danger",
          "delta": -5.79,
          "series": [
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 82.35,
              "target": 90,
              "volume": 59
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 62.5,
              "target": 90,
              "volume": 64
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 67.74,
              "target": 90,
              "volume": 53
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 66.67,
              "target": 90,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 58.33,
              "target": 90,
              "volume": 42
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 57.14,
              "target": 90,
              "volume": 38
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 81.82,
              "target": 90,
              "volume": 44
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 80,
              "target": 90,
              "volume": 50
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 62.5,
              "target": 90,
              "volume": 70
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 84.21,
              "target": 90,
              "volume": 57
            }
          ]
        },
        "volume": 1572,
        "q": {
          "total": 1572,
          "paq_ar": 1508,
          "pas": 64,
          "expreso": 57
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
        [
          "16 Nov",
          97.65,
          23089
        ],
        [
          "17 Nov",
          96.92,
          25991
        ],
        [
          "18 Nov",
          97.5,
          29556
        ],
        [
          "19 Nov",
          97.84,
          38061
        ],
        [
          "20 Nov",
          97.51,
          29930
        ],
        [
          "24 Nov",
          97.28,
          25954
        ],
        [
          "25 Nov",
          97.44,
          25159
        ],
        [
          "26 Nov",
          97.33,
          20920
        ],
        [
          "27 Nov",
          96.9,
          19528
        ],
        [
          "30 Nov",
          96.88,
          20844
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
          "16 Nov",
          88.3,
          23089
        ],
        [
          "17 Nov",
          87.27,
          25991
        ],
        [
          "18 Nov",
          87.98,
          29556
        ],
        [
          "19 Nov",
          88.45,
          38061
        ],
        [
          "20 Nov",
          88.71,
          29930
        ],
        [
          "24 Nov",
          89,
          25954
        ],
        [
          "25 Nov",
          88.51,
          25159
        ],
        [
          "26 Nov",
          88.73,
          20920
        ],
        [
          "27 Nov",
          88.63,
          19528
        ],
        [
          "30 Nov",
          88.55,
          20844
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
          "16 Nov",
          90.36,
          3402
        ],
        [
          "17 Nov",
          92.32,
          3500
        ],
        [
          "18 Nov",
          95.35,
          5253
        ],
        [
          "19 Nov",
          94.79,
          6614
        ],
        [
          "20 Nov",
          91.71,
          6288
        ],
        [
          "24 Nov",
          91.08,
          5581
        ],
        [
          "25 Nov",
          93.39,
          5747
        ],
        [
          "26 Nov",
          90.24,
          5123
        ],
        [
          "27 Nov",
          95.84,
          7200
        ],
        [
          "30 Nov",
          93.74,
          8019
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
          "16 Nov",
          67.08,
          3402
        ],
        [
          "17 Nov",
          67.57,
          3500
        ],
        [
          "18 Nov",
          67.49,
          5253
        ],
        [
          "19 Nov",
          66.66,
          6614
        ],
        [
          "20 Nov",
          65.68,
          6288
        ],
        [
          "24 Nov",
          65.6,
          5581
        ],
        [
          "25 Nov",
          65.7,
          5747
        ],
        [
          "26 Nov",
          65.63,
          5123
        ],
        [
          "27 Nov",
          66.35,
          7200
        ],
        [
          "30 Nov",
          63.49,
          8019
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
          "16 Nov",
          83.83,
          1515
        ],
        [
          "17 Nov",
          80.65,
          2010
        ],
        [
          "18 Nov",
          79.76,
          1225
        ],
        [
          "19 Nov",
          83.64,
          1595
        ],
        [
          "20 Nov",
          81.99,
          1177
        ],
        [
          "24 Nov",
          80.72,
          1022
        ],
        [
          "25 Nov",
          78.86,
          1140
        ],
        [
          "26 Nov",
          77.02,
          988
        ],
        [
          "27 Nov",
          83.99,
          1774
        ],
        [
          "30 Nov",
          77.58,
          1262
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
          "16 Nov",
          86.02,
          1515
        ],
        [
          "17 Nov",
          84.31,
          2010
        ],
        [
          "18 Nov",
          81.11,
          1225
        ],
        [
          "19 Nov",
          83.59,
          1595
        ],
        [
          "20 Nov",
          80.34,
          1177
        ],
        [
          "24 Nov",
          83.68,
          1022
        ],
        [
          "25 Nov",
          84.6,
          1140
        ],
        [
          "26 Nov",
          84.9,
          988
        ],
        [
          "27 Nov",
          85.53,
          1774
        ],
        [
          "30 Nov",
          83.5,
          1262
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
  }
};