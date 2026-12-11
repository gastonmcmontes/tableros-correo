window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "10/12/2026 09:50 hs",
  "lastSyncMoment": "11/12/2026 03:39 hs",
  "lastUpdate": "10/12/2026 09:50 hs",
  "pureDayLabel": "Día Hábil Anterior (09/12/2026)",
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
      "totalVolume": 159288,
      "vencidos": 159288,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 159288,
        "paq_ar": 124048,
        "pas": 35240,
        "expreso": 6532
      },
      "sla_paqar": {
        "value": 96.54,
        "target": 95,
        "volume": 124048,
        "status": "ok",
        "delta": 1.54,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 97.52,
        "target": 95,
        "delta": 2.52,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 78.9,
        "target": 95,
        "volume": 6532,
        "status": "danger",
        "delta": -16.1
      },
      "fv_expreso": {
        "value": 85.1,
        "target": 90,
        "volume": 6532,
        "status": "danger",
        "delta": -4.9
      },
      "fv_paqar": {
        "value": 88.64,
        "target": 90,
        "volume": 169895,
        "status": "warning",
        "delta": -1.36
      },
      "sla_pas": {
        "value": 88.69,
        "target": 95,
        "volume": 35240,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 35240,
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
      "periodDetail": "09/12/2026 (Última jornada cerrada)",
      "totalVolume": 31992,
      "vencidos": 31992,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 31992,
        "paq_ar": 26160,
        "pas": 5832,
        "expreso": 1295
      },
      "sla_paqar": {
        "value": 96.51,
        "target": 95,
        "volume": 26160,
        "status": "ok",
        "delta": 1.51,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 97.26,
        "target": 95,
        "delta": 2.26,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 82.16,
        "target": 95,
        "volume": 1295,
        "status": "danger",
        "delta": -12.84
      },
      "fv_expreso": {
        "value": 85.65,
        "target": 90,
        "volume": 1295,
        "status": "danger",
        "delta": -4.35
      },
      "fv_paqar": {
        "value": 89,
        "target": 90,
        "volume": 24295,
        "status": "warning",
        "delta": -1
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 5832,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 5832,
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
          "value": 96.59,
          "target": 95,
          "delta": 1.59,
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
          "volume": 20197
        },
        "fv_paqar": {
          "value": 90.93,
          "target": 90,
          "delta": 0.93,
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
          "volume": 20197
        },
        "sla_pas": {
          "value": 83.51,
          "target": 95,
          "delta": -11.49,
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
          "volume": 5220
        },
        "fv_pas": {
          "value": 74.89,
          "target": 90,
          "delta": -15.11,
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
          "volume": 5220
        },
        "sla_expreso": {
          "value": 71.71,
          "target": 95,
          "volume": 813,
          "status": "danger",
          "delta": -23.29
        },
        "fv_expreso": {
          "value": 89.38,
          "target": 90,
          "volume": 813,
          "status": "warning",
          "delta": -0.62
        },
        "volume": 25417,
        "q": {
          "total": 25417,
          "paq_ar": 20197,
          "pas": 5220,
          "expreso": 813
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.05,
          "target": 95,
          "delta": 1.05,
          "status": "ok",
          "series": [
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.01,
              "target": 95,
              "volume": 4352
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 96.64,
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
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 97.39,
              "target": 95,
              "volume": 4181
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 96.98,
              "target": 95,
              "volume": 4435
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 96.13,
              "target": 95,
              "volume": 3618
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 96.32,
              "target": 95,
              "volume": 3664
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 96.05,
              "target": 95,
              "volume": 4299
            }
          ],
          "volume": 4299
        },
        "fv_paqar": {
          "value": 91.42,
          "target": 90,
          "delta": 1.42,
          "status": "ok",
          "series": [
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.9,
              "target": 90,
              "volume": 4352
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.39,
              "target": 90,
              "volume": 4108
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 90.13,
              "target": 90,
              "volume": 3348
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.88,
              "target": 90,
              "volume": 3105
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 89.4,
              "target": 90,
              "volume": 3485
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 90.67,
              "target": 90,
              "volume": 4181
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 91,
              "target": 90,
              "volume": 4435
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 90.23,
              "target": 90,
              "volume": 3618
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 91.29,
              "target": 90,
              "volume": 3664
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 91.42,
              "target": 90,
              "volume": 4299
            }
          ],
          "volume": 4299
        },
        "sla_pas": {
          "value": 84.82,
          "target": 95,
          "delta": -10.18,
          "status": "danger",
          "series": [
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
              "volume": 1135
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 85.92,
              "target": 95,
              "volume": 1442
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 87.12,
              "target": 95,
              "volume": 1328
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.6,
              "target": 95,
              "volume": 1202
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 67.6,
              "target": 95,
              "volume": 1044
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 86.17,
              "target": 95,
              "volume": 948
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 80.8,
              "target": 95,
              "volume": 685
            }
          ],
          "volume": 685
        },
        "fv_pas": {
          "value": 73.72,
          "target": 90,
          "delta": -16.28,
          "status": "danger",
          "series": [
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
              "value": 69.49,
              "target": 90,
              "volume": 1135
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 73.41,
              "target": 90,
              "volume": 1442
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 82.36,
              "target": 90,
              "volume": 1328
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 79.32,
              "target": 90,
              "volume": 1202
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 75.14,
              "target": 90,
              "volume": 1044
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 78.51,
              "target": 90,
              "volume": 948
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 75.83,
              "target": 90,
              "volume": 685
            }
          ],
          "volume": 685
        },
        "sla_expreso": {
          "value": 84.03,
          "target": 95,
          "volume": 144,
          "status": "danger",
          "delta": -10.97,
          "series": [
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
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 63.31,
              "target": 95,
              "volume": 139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 65.24,
              "target": 95,
              "volume": 164
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 70.5,
              "target": 95,
              "volume": 200
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 75.9,
              "target": 95,
              "volume": 166
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 84.03,
              "target": 95,
              "volume": 144
            }
          ]
        },
        "fv_expreso": {
          "value": 87.06,
          "target": 90,
          "volume": 144,
          "status": "warning",
          "delta": -2.94,
          "series": [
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
              "value": 83.54,
              "target": 90,
              "volume": 125
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.19,
              "target": 90,
              "volume": 199
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 85.85,
              "target": 90,
              "volume": 157
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 87.1,
              "target": 90,
              "volume": 139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 90.65,
              "target": 90,
              "volume": 164
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 88.39,
              "target": 90,
              "volume": 200
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 93.14,
              "target": 90,
              "volume": 166
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 87.06,
              "target": 90,
              "volume": 144
            }
          ]
        },
        "volume": 4984,
        "q": {
          "total": 4984,
          "paq_ar": 4299,
          "pas": 685,
          "expreso": 144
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
          "value": 95.98,
          "target": 95,
          "delta": 0.98,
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
          "volume": 24478
        },
        "fv_paqar": {
          "value": 87.76,
          "target": 90,
          "delta": -2.24,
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
          "volume": 24478
        },
        "sla_pas": {
          "value": 95.64,
          "target": 95,
          "delta": 0.64,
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
          "volume": 8736
        },
        "fv_pas": {
          "value": 66.23,
          "target": 90,
          "delta": -23.77,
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
          "volume": 8736
        },
        "sla_expreso": {
          "value": 77.07,
          "target": 95,
          "volume": 1330,
          "status": "danger",
          "delta": -17.93
        },
        "fv_expreso": {
          "value": 86.45,
          "target": 90,
          "volume": 1330,
          "status": "danger",
          "delta": -3.55
        },
        "volume": 33214,
        "q": {
          "total": 33214,
          "paq_ar": 24478,
          "pas": 8736,
          "expreso": 1330
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.33,
          "target": 95,
          "delta": 0.33,
          "status": "ok",
          "series": [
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
              "value": 96.69,
              "target": 95,
              "volume": 3835
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 97.51,
              "target": 95,
              "volume": 5218
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 95.56,
              "target": 95,
              "volume": 5378
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 95.63,
              "target": 95,
              "volume": 4344
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 95.8,
              "target": 95,
              "volume": 4308
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 95.33,
              "target": 95,
              "volume": 5230
            }
          ],
          "volume": 5230
        },
        "fv_paqar": {
          "value": 88.77,
          "target": 90,
          "delta": -1.23,
          "status": "warning",
          "series": [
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
              "value": 89.21,
              "target": 90,
              "volume": 4905
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.66,
              "target": 90,
              "volume": 4169
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 90.2,
              "target": 90,
              "volume": 3795
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 87.97,
              "target": 90,
              "volume": 3835
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 88.36,
              "target": 90,
              "volume": 5218
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 89.1,
              "target": 90,
              "volume": 5378
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 87.2,
              "target": 90,
              "volume": 4344
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.73,
              "target": 90,
              "volume": 4308
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.77,
              "target": 90,
              "volume": 5230
            }
          ],
          "volume": 5230
        },
        "sla_pas": {
          "value": 94.9,
          "target": 95,
          "delta": -0.1,
          "status": "warning",
          "series": [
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
              "value": 93.07,
              "target": 95,
              "volume": 1489
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 94.39,
              "target": 95,
              "volume": 2155
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 94.13,
              "target": 95,
              "volume": 1784
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 93.85,
              "target": 95,
              "volume": 1857
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 85.63,
              "target": 95,
              "volume": 1035
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 86.89,
              "target": 95,
              "volume": 2655
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 93.24,
              "target": 95,
              "volume": 1443
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 94.3,
              "target": 95,
              "volume": 1746
            }
          ],
          "volume": 1746
        },
        "fv_pas": {
          "value": 67.7,
          "target": 90,
          "delta": -22.3,
          "status": "danger",
          "series": [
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
              "value": 76.86,
              "target": 90,
              "volume": 1489
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 66.23,
              "target": 90,
              "volume": 2155
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 59.96,
              "target": 90,
              "volume": 1784
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 68.49,
              "target": 90,
              "volume": 1857
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 63.58,
              "target": 90,
              "volume": 1035
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 70.2,
              "target": 90,
              "volume": 2655
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 76.22,
              "target": 90,
              "volume": 1443
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 68.42,
              "target": 90,
              "volume": 1746
            }
          ],
          "volume": 1746
        },
        "sla_expreso": {
          "value": 79.06,
          "target": 95,
          "volume": 277,
          "status": "danger",
          "delta": -15.94,
          "series": [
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
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 75.91,
              "target": 95,
              "volume": 220
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 70.59,
              "target": 95,
              "volume": 255
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 76.62,
              "target": 95,
              "volume": 278
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 82,
              "target": 95,
              "volume": 300
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 79.06,
              "target": 95,
              "volume": 277
            }
          ]
        },
        "fv_expreso": {
          "value": 89.92,
          "target": 90,
          "volume": 277,
          "status": "warning",
          "delta": -0.08,
          "series": [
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
              "value": 89.51,
              "target": 90,
              "volume": 211
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 84.38,
              "target": 90,
              "volume": 167
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.61,
              "target": 90,
              "volume": 353
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 85.61,
              "target": 90,
              "volume": 259
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 81.2,
              "target": 90,
              "volume": 220
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 90.51,
              "target": 90,
              "volume": 255
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 86.84,
              "target": 90,
              "volume": 278
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 83.77,
              "target": 90,
              "volume": 300
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 89.92,
              "target": 90,
              "volume": 277
            }
          ]
        },
        "volume": 6976,
        "q": {
          "total": 6976,
          "paq_ar": 5230,
          "pas": 1746,
          "expreso": 277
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
          "value": 95.66,
          "target": 95,
          "delta": 0.66,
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
          "volume": 22351
        },
        "fv_paqar": {
          "value": 88.82,
          "target": 90,
          "delta": -1.18,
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
          "volume": 22351
        },
        "sla_pas": {
          "value": 86.96,
          "target": 95,
          "delta": -8.04,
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
          "volume": 8349
        },
        "fv_pas": {
          "value": 61.35,
          "target": 90,
          "delta": -28.65,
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
          "volume": 8349
        },
        "sla_expreso": {
          "value": 71.93,
          "target": 95,
          "volume": 1033,
          "status": "danger",
          "delta": -23.07
        },
        "fv_expreso": {
          "value": 86.79,
          "target": 90,
          "volume": 1033,
          "status": "danger",
          "delta": -3.21
        },
        "volume": 30700,
        "q": {
          "total": 30700,
          "paq_ar": 22351,
          "pas": 8349,
          "expreso": 1033
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.39,
          "target": 95,
          "delta": 2.39,
          "status": "ok",
          "series": [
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
              "value": 97.2,
              "target": 95,
              "volume": 3465
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 96.79,
              "target": 95,
              "volume": 4115
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 93.54,
              "target": 95,
              "volume": 4613
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 94.84,
              "target": 95,
              "volume": 4899
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 96.69,
              "target": 95,
              "volume": 3959
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 96.06,
              "target": 95,
              "volume": 4242
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 97.39,
              "target": 95,
              "volume": 4638
            }
          ],
          "volume": 4638
        },
        "fv_paqar": {
          "value": 88.39,
          "target": 90,
          "delta": -1.61,
          "status": "warning",
          "series": [
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 87.67,
              "target": 90,
              "volume": 4373
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 87.17,
              "target": 90,
              "volume": 4417
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.15,
              "target": 90,
              "volume": 3605
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 87.79,
              "target": 90,
              "volume": 3465
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 86.39,
              "target": 90,
              "volume": 4115
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 88.31,
              "target": 90,
              "volume": 4613
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.76,
              "target": 90,
              "volume": 4899
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 88.84,
              "target": 90,
              "volume": 3959
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 89.83,
              "target": 90,
              "volume": 4242
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.39,
              "target": 90,
              "volume": 4638
            }
          ],
          "volume": 4638
        },
        "sla_pas": {
          "value": 84.44,
          "target": 95,
          "delta": -10.56,
          "status": "danger",
          "series": [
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
              "value": 78.05,
              "target": 95,
              "volume": 1204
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
              "value": 89.67,
              "target": 95,
              "volume": 1185
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 78.12,
              "target": 95,
              "volume": 2162
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 80.56,
              "target": 95,
              "volume": 1357
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 80.39,
              "target": 95,
              "volume": 2129
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 65.14,
              "target": 95,
              "volume": 1898
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 88.18,
              "target": 95,
              "volume": 1641
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.13,
              "target": 95,
              "volume": 1324
            }
          ],
          "volume": 1324
        },
        "fv_pas": {
          "value": 63.97,
          "target": 90,
          "delta": -26.03,
          "status": "danger",
          "series": [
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
              "value": 69.14,
              "target": 90,
              "volume": 1204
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
              "value": 71.55,
              "target": 90,
              "volume": 1185
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 65.97,
              "target": 90,
              "volume": 2162
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 56.28,
              "target": 90,
              "volume": 1357
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 53.31,
              "target": 90,
              "volume": 2129
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 64.37,
              "target": 90,
              "volume": 1898
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 63.09,
              "target": 90,
              "volume": 1641
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 58.22,
              "target": 90,
              "volume": 1324
            }
          ],
          "volume": 1324
        },
        "sla_expreso": {
          "value": 78.06,
          "target": 95,
          "volume": 196,
          "status": "danger",
          "delta": -16.94,
          "series": [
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
              "value": 84.1,
              "target": 95,
              "volume": 283
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 80.9,
              "target": 95,
              "volume": 199
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 69.02,
              "target": 95,
              "volume": 184
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 67.34,
              "target": 95,
              "volume": 199
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 73.93,
              "target": 95,
              "volume": 234
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 70.91,
              "target": 95,
              "volume": 220
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 78.06,
              "target": 95,
              "volume": 196
            }
          ]
        },
        "fv_expreso": {
          "value": 88.24,
          "target": 90,
          "volume": 196,
          "status": "warning",
          "delta": -1.76,
          "series": [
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
              "value": 75.53,
              "target": 90,
              "volume": 165
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 82.04,
              "target": 90,
              "volume": 283
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 83.33,
              "target": 90,
              "volume": 199
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 86.36,
              "target": 90,
              "volume": 184
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 91.2,
              "target": 90,
              "volume": 199
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 82.43,
              "target": 90,
              "volume": 234
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 86.72,
              "target": 90,
              "volume": 220
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.24,
              "target": 90,
              "volume": 196
            }
          ]
        },
        "volume": 5962,
        "q": {
          "total": 5962,
          "paq_ar": 4638,
          "pas": 1324,
          "expreso": 196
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
          "value": 97.03,
          "target": 95,
          "delta": 2.03,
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
          "volume": 21449
        },
        "fv_paqar": {
          "value": 89.63,
          "target": 90,
          "delta": -0.37,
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
          "volume": 21449
        },
        "sla_pas": {
          "value": 91.41,
          "target": 95,
          "delta": -3.59,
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
          "volume": 6325
        },
        "fv_pas": {
          "value": 72.3,
          "target": 90,
          "delta": -17.7,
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
          "volume": 6325
        },
        "sla_expreso": {
          "value": 82.75,
          "target": 95,
          "volume": 1078,
          "status": "danger",
          "delta": -12.25
        },
        "fv_expreso": {
          "value": 85.77,
          "target": 90,
          "volume": 1078,
          "status": "danger",
          "delta": -4.23
        },
        "volume": 27774,
        "q": {
          "total": 27774,
          "paq_ar": 21449,
          "pas": 6325,
          "expreso": 1078
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.74,
          "target": 95,
          "delta": 0.74,
          "status": "ok",
          "series": [
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.11,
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
              "value": 97.61,
              "target": 95,
              "volume": 3466
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 96.94,
              "target": 95,
              "volume": 3461
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 97.42,
              "target": 95,
              "volume": 4536
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 97.71,
              "target": 95,
              "volume": 4708
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 97.77,
              "target": 95,
              "volume": 3810
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 96.59,
              "target": 95,
              "volume": 3722
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 95.74,
              "target": 95,
              "volume": 4673
            }
          ],
          "volume": 4673
        },
        "fv_paqar": {
          "value": 90.25,
          "target": 90,
          "delta": 0.25,
          "status": "ok",
          "series": [
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 89.87,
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
              "value": 89.53,
              "target": 90,
              "volume": 3654
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 89.39,
              "target": 90,
              "volume": 3466
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 89.99,
              "target": 90,
              "volume": 3461
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 88.68,
              "target": 90,
              "volume": 4536
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 87.99,
              "target": 90,
              "volume": 4708
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 90.95,
              "target": 90,
              "volume": 3810
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 90.83,
              "target": 90,
              "volume": 3722
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 90.25,
              "target": 90,
              "volume": 4673
            }
          ],
          "volume": 4673
        },
        "sla_pas": {
          "value": 93.1,
          "target": 95,
          "delta": -1.9,
          "status": "warning",
          "series": [
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.58,
              "target": 95,
              "volume": 1107
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 90.7,
              "target": 95,
              "volume": 854
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 81.31,
              "target": 95,
              "volume": 616
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 91.34,
              "target": 95,
              "volume": 1200
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.56,
              "target": 95,
              "volume": 1675
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 91.96,
              "target": 95,
              "volume": 1424
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 85.2,
              "target": 95,
              "volume": 1279
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 81.6,
              "target": 95,
              "volume": 1038
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.61,
              "target": 95,
              "volume": 1327
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 86.3,
              "target": 95,
              "volume": 1248
            }
          ],
          "volume": 1248
        },
        "fv_pas": {
          "value": 72.84,
          "target": 90,
          "delta": -17.16,
          "status": "danger",
          "series": [
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 72.2,
              "target": 90,
              "volume": 1107
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 67.25,
              "target": 90,
              "volume": 854
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 72.41,
              "target": 90,
              "volume": 616
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 76.63,
              "target": 90,
              "volume": 1200
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 71.84,
              "target": 90,
              "volume": 1675
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 74.56,
              "target": 90,
              "volume": 1424
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 70.68,
              "target": 90,
              "volume": 1279
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 70.84,
              "target": 90,
              "volume": 1038
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 81.36,
              "target": 90,
              "volume": 1327
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 74.64,
              "target": 90,
              "volume": 1248
            }
          ],
          "volume": 1248
        },
        "sla_expreso": {
          "value": 77.99,
          "target": 95,
          "volume": 209,
          "status": "danger",
          "delta": -17.01,
          "series": [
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
              "value": 86.2,
              "target": 95,
              "volume": 326
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 77.51,
              "target": 95,
              "volume": 209
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 76.28,
              "target": 95,
              "volume": 156
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 83.04,
              "target": 95,
              "volume": 224
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 88.11,
              "target": 95,
              "volume": 227
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 85.5,
              "target": 95,
              "volume": 262
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 77.99,
              "target": 95,
              "volume": 209
            }
          ]
        },
        "fv_expreso": {
          "value": 87.39,
          "target": 90,
          "volume": 209,
          "status": "warning",
          "delta": -2.61,
          "series": [
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 82.83,
              "target": 90,
              "volume": 157
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 86.89,
              "target": 90,
              "volume": 181
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 90.18,
              "target": 90,
              "volume": 169
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.7,
              "target": 90,
              "volume": 326
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 83.21,
              "target": 90,
              "volume": 209
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 81.19,
              "target": 90,
              "volume": 156
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 81.76,
              "target": 90,
              "volume": 224
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 84.94,
              "target": 90,
              "volume": 227
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 91.91,
              "target": 90,
              "volume": 262
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 87.39,
              "target": 90,
              "volume": 209
            }
          ]
        },
        "volume": 5921,
        "q": {
          "total": 5921,
          "paq_ar": 4673,
          "pas": 1248,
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
          "value": 97.79,
          "target": 95,
          "delta": 2.79,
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
          "volume": 25563
        },
        "fv_paqar": {
          "value": 88.26,
          "target": 90,
          "delta": -1.74,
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
          "volume": 25563
        },
        "sla_pas": {
          "value": 95.95,
          "target": 95,
          "delta": 0.95,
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
          "volume": 6458
        },
        "fv_pas": {
          "value": 66.85,
          "target": 90,
          "delta": -23.15,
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
          "volume": 6458
        },
        "sla_expreso": {
          "value": 88.17,
          "target": 95,
          "volume": 1970,
          "status": "danger",
          "delta": -6.83
        },
        "fv_expreso": {
          "value": 81.58,
          "target": 90,
          "volume": 1970,
          "status": "danger",
          "delta": -8.42
        },
        "volume": 32021,
        "q": {
          "total": 32021,
          "paq_ar": 25563,
          "pas": 6458,
          "expreso": 1970
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.87,
          "target": 95,
          "delta": 2.87,
          "status": "ok",
          "series": [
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
              "value": 98.38,
              "target": 95,
              "volume": 4433
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 97.71,
              "target": 95,
              "volume": 4277
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 97.82,
              "target": 95,
              "volume": 4440
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 98.16,
              "target": 95,
              "volume": 5488
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 97.79,
              "target": 95,
              "volume": 5655
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 97.62,
              "target": 95,
              "volume": 4575
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 97.45,
              "target": 95,
              "volume": 4547
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 97.87,
              "target": 95,
              "volume": 5298
            }
          ],
          "volume": 5298
        },
        "fv_paqar": {
          "value": 88.87,
          "target": 90,
          "delta": -1.13,
          "status": "warning",
          "series": [
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 90.15,
              "target": 90,
              "volume": 5593
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.39,
              "target": 90,
              "volume": 5422
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 87.74,
              "target": 90,
              "volume": 4433
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.11,
              "target": 90,
              "volume": 4277
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.43,
              "target": 90,
              "volume": 4440
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 87.93,
              "target": 90,
              "volume": 5488
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.04,
              "target": 90,
              "volume": 5655
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 88.07,
              "target": 90,
              "volume": 4575
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 88.45,
              "target": 90,
              "volume": 4547
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.87,
              "target": 90,
              "volume": 5298
            }
          ],
          "volume": 5298
        },
        "sla_pas": {
          "value": 95.68,
          "target": 95,
          "delta": 0.68,
          "status": "ok",
          "series": [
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
              "value": 92.88,
              "target": 95,
              "volume": 1110
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 93.79,
              "target": 95,
              "volume": 1295
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 93.35,
              "target": 95,
              "volume": 1488
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 93.48,
              "target": 95,
              "volume": 958
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 94.14,
              "target": 95,
              "volume": 1385
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 82.07,
              "target": 95,
              "volume": 1595
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 75.89,
              "target": 95,
              "volume": 1488
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.08,
              "target": 95,
              "volume": 1160
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 94.55,
              "target": 95,
              "volume": 811
            }
          ],
          "volume": 811
        },
        "fv_pas": {
          "value": 61.78,
          "target": 90,
          "delta": -28.22,
          "status": "danger",
          "series": [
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
              "value": 68.92,
              "target": 90,
              "volume": 1110
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 66.05,
              "target": 90,
              "volume": 1295
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 65.35,
              "target": 90,
              "volume": 1488
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 73.09,
              "target": 90,
              "volume": 958
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 76.08,
              "target": 90,
              "volume": 1385
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 72.08,
              "target": 90,
              "volume": 1595
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 77.11,
              "target": 90,
              "volume": 1488
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 61.12,
              "target": 90,
              "volume": 1160
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 67.66,
              "target": 90,
              "volume": 811
            }
          ],
          "volume": 811
        },
        "sla_expreso": {
          "value": 90.39,
          "target": 95,
          "volume": 406,
          "status": "danger",
          "delta": -4.61,
          "series": [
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
              "value": 91.16,
              "target": 95,
              "volume": 543
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 85.3,
              "target": 95,
              "volume": 381
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 86.8,
              "target": 95,
              "volume": 341
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 86.42,
              "target": 95,
              "volume": 346
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 86.78,
              "target": 95,
              "volume": 454
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 90.07,
              "target": 95,
              "volume": 423
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 90.39,
              "target": 95,
              "volume": 406
            }
          ]
        },
        "fv_expreso": {
          "value": 81.48,
          "target": 90,
          "volume": 406,
          "status": "danger",
          "delta": -8.52,
          "series": [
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
              "value": 82.95,
              "target": 90,
              "volume": 356
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 87.57,
              "target": 90,
              "volume": 312
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 85.5,
              "target": 90,
              "volume": 543
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 79.31,
              "target": 90,
              "volume": 381
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 79.08,
              "target": 90,
              "volume": 341
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 84.47,
              "target": 90,
              "volume": 346
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 82.92,
              "target": 90,
              "volume": 454
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 79.85,
              "target": 90,
              "volume": 423
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 81.48,
              "target": 90,
              "volume": 406
            }
          ]
        },
        "volume": 6109,
        "q": {
          "total": 6109,
          "paq_ar": 5298,
          "pas": 811,
          "expreso": 406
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
          "value": 95.55,
          "target": 95,
          "delta": 0.55,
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
          "volume": 10010
        },
        "fv_paqar": {
          "value": 84.69,
          "target": 90,
          "delta": -5.31,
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
          "volume": 10010
        },
        "sla_pas": {
          "value": 82.24,
          "target": 95,
          "delta": -12.76,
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
          "volume": 152
        },
        "fv_pas": {
          "value": 71.71,
          "target": 90,
          "delta": -18.29,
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
          "volume": 152
        },
        "sla_expreso": {
          "value": 56.49,
          "target": 95,
          "volume": 308,
          "status": "danger",
          "delta": -38.51
        },
        "fv_expreso": {
          "value": 81.7,
          "target": 90,
          "volume": 308,
          "status": "danger",
          "delta": -8.3
        },
        "volume": 10162,
        "q": {
          "total": 10162,
          "paq_ar": 10010,
          "pas": 152,
          "expreso": 308
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.79,
          "target": 95,
          "delta": 1.79,
          "status": "ok",
          "series": [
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
              "value": 97.21,
              "target": 95,
              "volume": 1508
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 96.17,
              "target": 95,
              "volume": 2139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 96.51,
              "target": 95,
              "volume": 2232
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 91.6,
              "target": 95,
              "volume": 1893
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 96.46,
              "target": 95,
              "volume": 1724
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 96.79,
              "target": 95,
              "volume": 2022
            }
          ],
          "volume": 2022
        },
        "fv_paqar": {
          "value": 83.56,
          "target": 90,
          "delta": -6.44,
          "status": "danger",
          "series": [
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 86.07,
              "target": 90,
              "volume": 2045
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 86.16,
              "target": 90,
              "volume": 1965
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 87.54,
              "target": 90,
              "volume": 1711
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 85.57,
              "target": 90,
              "volume": 1420
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 85.5,
              "target": 90,
              "volume": 1508
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 85.21,
              "target": 90,
              "volume": 2139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 82.42,
              "target": 90,
              "volume": 2232
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 87.41,
              "target": 90,
              "volume": 1893
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 85.5,
              "target": 90,
              "volume": 1724
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 83.56,
              "target": 90,
              "volume": 2022
            }
          ],
          "volume": 2022
        },
        "sla_pas": {
          "value": 88.89,
          "target": 95,
          "delta": -6.11,
          "status": "danger",
          "series": [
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
              "volume": 45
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
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 84.63,
              "target": 95,
              "volume": 36
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 65.62,
              "target": 95,
              "volume": 27
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 75.94,
              "target": 95,
              "volume": 38
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 77.71,
              "target": 95,
              "volume": 32
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 94.29,
              "target": 95,
              "volume": 18
            }
          ],
          "volume": 18
        },
        "fv_pas": {
          "value": 55.56,
          "target": 90,
          "delta": -34.44,
          "status": "danger",
          "series": [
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
              "value": 70.41,
              "target": 90,
              "volume": 45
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
              "value": 58.1,
              "target": 90,
              "volume": 64
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 70.69,
              "target": 90,
              "volume": 36
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 63.54,
              "target": 90,
              "volume": 27
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 50,
              "target": 90,
              "volume": 38
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 90.48,
              "target": 90,
              "volume": 32
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 45.71,
              "target": 90,
              "volume": 18
            }
          ],
          "volume": 18
        },
        "sla_expreso": {
          "value": 65.08,
          "target": 95,
          "volume": 63,
          "status": "danger",
          "delta": -29.92,
          "series": [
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
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 60.38,
              "target": 95,
              "volume": 53
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 60.78,
              "target": 95,
              "volume": 51
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 35.71,
              "target": 95,
              "volume": 70
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 63.38,
              "target": 95,
              "volume": 71
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 65.08,
              "target": 95,
              "volume": 63
            }
          ]
        },
        "fv_expreso": {
          "value": 77.27,
          "target": 90,
          "volume": 63,
          "status": "danger",
          "delta": -12.73,
          "series": [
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
              "value": 83.33,
              "target": 90,
              "volume": 44
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 81.48,
              "target": 90,
              "volume": 50
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 66.67,
              "target": 90,
              "volume": 70
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 80,
              "target": 90,
              "volume": 57
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 89.66,
              "target": 90,
              "volume": 53
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 62.5,
              "target": 90,
              "volume": 51
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 82.86,
              "target": 90,
              "volume": 70
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 94.29,
              "target": 90,
              "volume": 71
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 77.27,
              "target": 90,
              "volume": 63
            }
          ]
        },
        "volume": 2040,
        "q": {
          "total": 2040,
          "paq_ar": 2022,
          "pas": 18,
          "expreso": 63
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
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
          97.34,
          20920
        ],
        [
          "27 Nov",
          96.97,
          19528
        ],
        [
          "30 Nov",
          97.11,
          20844
        ],
        [
          "1 Dic",
          96.8,
          26175
        ],
        [
          "2 Dic",
          96.57,
          27307
        ],
        [
          "3 Dic",
          96.33,
          22199
        ],
        [
          "4 Dic",
          96.46,
          22207
        ],
        [
          "9 Dic",
          96.51,
          26160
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
          "24 Nov",
          88.96,
          25954
        ],
        [
          "25 Nov",
          88.46,
          25159
        ],
        [
          "26 Nov",
          88.64,
          20920
        ],
        [
          "27 Nov",
          88.55,
          19528
        ],
        [
          "30 Nov",
          88.18,
          20844
        ],
        [
          "1 Dic",
          88.39,
          26175
        ],
        [
          "2 Dic",
          88.31,
          27307
        ],
        [
          "3 Dic",
          88.86,
          22199
        ],
        [
          "4 Dic",
          88.72,
          22207
        ],
        [
          "9 Dic",
          89,
          26160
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
          "24 Nov",
          91.06,
          5585
        ],
        [
          "25 Nov",
          93.37,
          5752
        ],
        [
          "26 Nov",
          90.26,
          5135
        ],
        [
          "27 Nov",
          95.85,
          7225
        ],
        [
          "30 Nov",
          93.74,
          8085
        ],
        [
          "1 Dic",
          93.71,
          7387
        ],
        [
          "2 Dic",
          90.25,
          7267
        ],
        [
          "3 Dic",
          89.11,
          8161
        ],
        [
          "4 Dic",
          91.23,
          6551
        ],
        [
          "9 Dic",
          91.05,
          5832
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
          "24 Nov",
          65.57,
          5585
        ],
        [
          "25 Nov",
          65.7,
          5752
        ],
        [
          "26 Nov",
          65.55,
          5135
        ],
        [
          "27 Nov",
          66.2,
          7225
        ],
        [
          "30 Nov",
          63.41,
          8085
        ],
        [
          "1 Dic",
          66.33,
          7387
        ],
        [
          "2 Dic",
          65.8,
          7267
        ],
        [
          "3 Dic",
          68.41,
          8161
        ],
        [
          "4 Dic",
          69.67,
          6551
        ],
        [
          "9 Dic",
          67.8,
          5832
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
          84.39,
          1774
        ],
        [
          "30 Nov",
          79.32,
          1262
        ],
        [
          "1 Dic",
          75.85,
          1093
        ],
        [
          "2 Dic",
          75.63,
          1239
        ],
        [
          "3 Dic",
          78.33,
          1463
        ],
        [
          "4 Dic",
          81.69,
          1442
        ],
        [
          "9 Dic",
          82.16,
          1295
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
          "24 Nov",
          83.54,
          1022
        ],
        [
          "25 Nov",
          84.59,
          1140
        ],
        [
          "26 Nov",
          84.79,
          988
        ],
        [
          "27 Nov",
          85.58,
          1774
        ],
        [
          "30 Nov",
          82.72,
          1262
        ],
        [
          "1 Dic",
          82.63,
          1093
        ],
        [
          "2 Dic",
          86.15,
          1239
        ],
        [
          "3 Dic",
          84.56,
          1463
        ],
        [
          "4 Dic",
          86.16,
          1442
        ],
        [
          "9 Dic",
          85.65,
          1295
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
      "latest": 2.91,
      "prev": 2.86,
      "delta": 0.05,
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
          2.91
        ]
      ]
    },
    "lt_expreso": {
      "latest": 2.19,
      "prev": 2.21,
      "delta": -0.02,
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
          2.19
        ]
      ]
    },
    "volumen_impuesto": {
      "mes_total": 770135,
      "mes_prev": 2419975,
      "mes_delta_pct": -68.2,
      "mes_clasico": 713490,
      "mes_expreso": 36076,
      "mes_nd": 20569,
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
          2419975
        ],
        [
          "Dic",
          770135
        ]
      ],
      "dia_op_nro": 5,
      "dia_total": 301555,
      "dia_prev": 115281,
      "dia_delta_pct": 161.6,
      "dia_clasico": 280332,
      "dia_expreso": 13857,
      "dia_nd": 7366,
      "dia_series": [
        [
          "Día 15",
          180910
        ],
        [
          "Día 16",
          119959
        ],
        [
          "Día 17",
          102573
        ],
        [
          "Día 18",
          106137
        ],
        [
          "Día 19",
          172794
        ],
        [
          "Día 1",
          128662
        ],
        [
          "Día 2",
          118022
        ],
        [
          "Día 3",
          106615
        ],
        [
          "Día 4",
          115281
        ],
        [
          "Día 5",
          301555
        ]
      ]
    }
  }
};