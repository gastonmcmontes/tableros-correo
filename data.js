window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "11/12/2026 15:31 hs",
  "lastSyncMoment": "11/12/2026 16:41 hs",
  "lastUpdate": "11/12/2026 15:31 hs",
  "pureDayLabel": "Día Hábil Anterior (10/12/2026)",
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
      "totalVolume": 192931,
      "vencidos": 192931,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 192931,
        "paq_ar": 151983,
        "pas": 40948,
        "expreso": 8066
      },
      "sla_paqar": {
        "value": 96.48,
        "target": 95,
        "volume": 151983,
        "status": "ok",
        "delta": 1.48,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 97.59,
        "target": 95,
        "delta": 2.59,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 76.73,
        "target": 95,
        "volume": 8066,
        "status": "danger",
        "delta": -18.27
      },
      "fv_expreso": {
        "value": 84.44,
        "target": 90,
        "volume": 8066,
        "status": "danger",
        "delta": -5.56
      },
      "fv_paqar": {
        "value": 88.5,
        "target": 90,
        "volume": 169895,
        "status": "warning",
        "delta": -1.5
      },
      "sla_pas": {
        "value": 88.69,
        "target": 95,
        "volume": 40948,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 40948,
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
      "periodDetail": "10/12/2026 (Última jornada cerrada)",
      "totalVolume": 33590,
      "vencidos": 33590,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 33590,
        "paq_ar": 27935,
        "pas": 5655,
        "expreso": 1534
      },
      "sla_paqar": {
        "value": 95.98,
        "target": 95,
        "volume": 27935,
        "status": "ok",
        "delta": 0.98,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 97.69,
        "target": 95,
        "delta": 2.69,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 66.56,
        "target": 95,
        "volume": 1534,
        "status": "danger",
        "delta": -28.44
      },
      "fv_expreso": {
        "value": 81.58,
        "target": 90,
        "volume": 1534,
        "status": "danger",
        "delta": -8.42
      },
      "fv_paqar": {
        "value": 88.16,
        "target": 90,
        "volume": 24295,
        "status": "warning",
        "delta": -1.84
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 5655,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 5655,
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
          "value": 96.5,
          "target": 95,
          "delta": 1.5,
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
          "volume": 25002
        },
        "fv_paqar": {
          "value": 90.96,
          "target": 90,
          "delta": 0.96,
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
          "volume": 25002
        },
        "sla_pas": {
          "value": 83.41,
          "target": 95,
          "delta": -11.59,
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
          "volume": 6264
        },
        "fv_pas": {
          "value": 74.9,
          "target": 90,
          "delta": -15.1,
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
          "volume": 6264
        },
        "sla_expreso": {
          "value": 69.99,
          "target": 95,
          "volume": 1013,
          "status": "danger",
          "delta": -25.01
        },
        "fv_expreso": {
          "value": 89.5,
          "target": 90,
          "volume": 1013,
          "status": "warning",
          "delta": -0.5
        },
        "volume": 31266,
        "q": {
          "total": 31266,
          "paq_ar": 25002,
          "pas": 6264,
          "expreso": 1013
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.98,
          "target": 95,
          "delta": 0.98,
          "status": "ok",
          "series": [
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
              "value": 97.02,
              "target": 95,
              "volume": 4435
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 96.16,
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
              "value": 96.09,
              "target": 95,
              "volume": 4299
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 95.98,
              "target": 95,
              "volume": 4805
            }
          ],
          "volume": 4805
        },
        "fv_paqar": {
          "value": 91.09,
          "target": 90,
          "delta": 1.09,
          "status": "ok",
          "series": [
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.48,
              "target": 90,
              "volume": 4108
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 90.19,
              "target": 90,
              "volume": 3348
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.93,
              "target": 90,
              "volume": 3105
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 89.41,
              "target": 90,
              "volume": 3485
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 90.64,
              "target": 90,
              "volume": 4181
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 91.03,
              "target": 90,
              "volume": 4435
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 90.31,
              "target": 90,
              "volume": 3618
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 91.27,
              "target": 90,
              "volume": 3664
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 91.35,
              "target": 90,
              "volume": 4299
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 91.09,
              "target": 90,
              "volume": 4805
            }
          ],
          "volume": 4805
        },
        "sla_pas": {
          "value": 83,
          "target": 95,
          "delta": -12,
          "status": "danger",
          "series": [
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
              "value": 85.93,
              "target": 95,
              "volume": 1443
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 87.12,
              "target": 95,
              "volume": 1329
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.61,
              "target": 95,
              "volume": 1204
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 67.62,
              "target": 95,
              "volume": 1045
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 86.18,
              "target": 95,
              "volume": 950
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 80.72,
              "target": 95,
              "volume": 693
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 75.62,
              "target": 95,
              "volume": 1030
            }
          ],
          "volume": 1030
        },
        "fv_pas": {
          "value": 75.05,
          "target": 90,
          "delta": -14.95,
          "status": "danger",
          "series": [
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
              "value": 73.45,
              "target": 90,
              "volume": 1443
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 82.37,
              "target": 90,
              "volume": 1329
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 79.45,
              "target": 90,
              "volume": 1204
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 75.19,
              "target": 90,
              "volume": 1045
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 78.58,
              "target": 90,
              "volume": 950
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 75.79,
              "target": 90,
              "volume": 693
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 81.53,
              "target": 90,
              "volume": 1030
            }
          ],
          "volume": 1030
        },
        "sla_expreso": {
          "value": 63,
          "target": 95,
          "volume": 200,
          "status": "danger",
          "delta": -32,
          "series": [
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
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 63,
              "target": 95,
              "volume": 200
            }
          ]
        },
        "fv_expreso": {
          "value": 89.02,
          "target": 90,
          "volume": 200,
          "status": "warning",
          "delta": -0.98,
          "series": [
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 85.39,
              "target": 90,
              "volume": 138
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 83.75,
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
              "value": 90.83,
              "target": 90,
              "volume": 164
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 88.6,
              "target": 90,
              "volume": 200
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 93.33,
              "target": 90,
              "volume": 166
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 87.63,
              "target": 90,
              "volume": 144
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 89.02,
              "target": 90,
              "volume": 200
            }
          ]
        },
        "volume": 5835,
        "q": {
          "total": 5835,
          "paq_ar": 4805,
          "pas": 1030,
          "expreso": 200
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
          "value": 95.97,
          "target": 95,
          "delta": 0.97,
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
          "volume": 29952
        },
        "fv_paqar": {
          "value": 87.99,
          "target": 90,
          "delta": -2.01,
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
          "volume": 29952
        },
        "sla_pas": {
          "value": 95.57,
          "target": 95,
          "delta": 0.57,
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
          "volume": 10194
        },
        "fv_pas": {
          "value": 66.73,
          "target": 90,
          "delta": -23.27,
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
          "volume": 10194
        },
        "sla_expreso": {
          "value": 74.43,
          "target": 95,
          "volume": 1623,
          "status": "danger",
          "delta": -20.57
        },
        "fv_expreso": {
          "value": 86.67,
          "target": 90,
          "volume": 1623,
          "status": "danger",
          "delta": -3.33
        },
        "volume": 40146,
        "q": {
          "total": 40146,
          "paq_ar": 29952,
          "pas": 10194,
          "expreso": 1623
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.91,
          "target": 95,
          "delta": 0.91,
          "status": "ok",
          "series": [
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
              "value": 95.37,
              "target": 95,
              "volume": 5230
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 95.91,
              "target": 95,
              "volume": 5474
            }
          ],
          "volume": 5474
        },
        "fv_paqar": {
          "value": 89.19,
          "target": 90,
          "delta": -0.81,
          "status": "warning",
          "series": [
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 89.22,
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
              "value": 88.37,
              "target": 90,
              "volume": 5218
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 89.11,
              "target": 90,
              "volume": 5378
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 87.18,
              "target": 90,
              "volume": 4344
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.65,
              "target": 90,
              "volume": 4308
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.73,
              "target": 90,
              "volume": 5230
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 89.19,
              "target": 90,
              "volume": 5474
            }
          ],
          "volume": 5474
        },
        "sla_pas": {
          "value": 95.07,
          "target": 95,
          "delta": 0.07,
          "status": "ok",
          "series": [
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
              "value": 85.65,
              "target": 95,
              "volume": 1053
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 86.89,
              "target": 95,
              "volume": 2654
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
              "volume": 1747
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 97.3,
              "target": 95,
              "volume": 1440
            }
          ],
          "volume": 1440
        },
        "fv_pas": {
          "value": 69.38,
          "target": 90,
          "delta": -20.62,
          "status": "danger",
          "series": [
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
              "value": 63.81,
              "target": 90,
              "volume": 1053
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 70.21,
              "target": 90,
              "volume": 2654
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
              "value": 68.39,
              "target": 90,
              "volume": 1747
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 64.77,
              "target": 90,
              "volume": 1440
            }
          ],
          "volume": 1440
        },
        "sla_expreso": {
          "value": 62.46,
          "target": 95,
          "volume": 293,
          "status": "danger",
          "delta": -32.54,
          "series": [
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
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 62.46,
              "target": 95,
              "volume": 293
            }
          ]
        },
        "fv_expreso": {
          "value": 89.72,
          "target": 90,
          "volume": 293,
          "status": "warning",
          "delta": -0.28,
          "series": [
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
              "value": 90.57,
              "target": 90,
              "volume": 255
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 86.08,
              "target": 90,
              "volume": 278
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.34,
              "target": 90,
              "volume": 300
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.64,
              "target": 90,
              "volume": 277
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 89.72,
              "target": 90,
              "volume": 293
            }
          ]
        },
        "volume": 6914,
        "q": {
          "total": 6914,
          "paq_ar": 5474,
          "pas": 1440,
          "expreso": 293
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
          "value": 95.57,
          "target": 95,
          "delta": 0.57,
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
          "volume": 27400
        },
        "fv_paqar": {
          "value": 88.52,
          "target": 90,
          "delta": -1.48,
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
          "volume": 27400
        },
        "sla_pas": {
          "value": 87.34,
          "target": 95,
          "delta": -7.66,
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
          "volume": 8973
        },
        "fv_pas": {
          "value": 61.45,
          "target": 90,
          "delta": -28.55,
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
          "volume": 8973
        },
        "sla_expreso": {
          "value": 68.41,
          "target": 95,
          "volume": 1342,
          "status": "danger",
          "delta": -26.59
        },
        "fv_expreso": {
          "value": 84.5,
          "target": 90,
          "volume": 1342,
          "status": "danger",
          "delta": -5.5
        },
        "volume": 36373,
        "q": {
          "total": 36373,
          "paq_ar": 27400,
          "pas": 8973,
          "expreso": 1342
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.11,
          "target": 95,
          "delta": 0.11,
          "status": "ok",
          "series": [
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
              "value": 97.48,
              "target": 95,
              "volume": 4638
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 95.11,
              "target": 95,
              "volume": 5049
            }
          ],
          "volume": 5049
        },
        "fv_paqar": {
          "value": 87.44,
          "target": 90,
          "delta": -2.56,
          "status": "warning",
          "series": [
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
              "value": 88.32,
              "target": 90,
              "volume": 4613
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.74,
              "target": 90,
              "volume": 4899
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 88.83,
              "target": 90,
              "volume": 3959
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 89.7,
              "target": 90,
              "volume": 4242
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.24,
              "target": 90,
              "volume": 4638
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.44,
              "target": 90,
              "volume": 5049
            }
          ],
          "volume": 5049
        },
        "sla_pas": {
          "value": 92.39,
          "target": 95,
          "delta": -2.61,
          "status": "warning",
          "series": [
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
              "volume": 1358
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
              "volume": 1643
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.6,
              "target": 95,
              "volume": 1327
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 95.81,
              "target": 95,
              "volume": 618
            }
          ],
          "volume": 618
        },
        "fv_pas": {
          "value": 62.62,
          "target": 90,
          "delta": -27.38,
          "status": "danger",
          "series": [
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
              "value": 56.29,
              "target": 90,
              "volume": 1358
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
              "value": 63.08,
              "target": 90,
              "volume": 1643
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 60.01,
              "target": 90,
              "volume": 1327
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 66.94,
              "target": 90,
              "volume": 618
            }
          ],
          "volume": 618
        },
        "sla_expreso": {
          "value": 56.31,
          "target": 95,
          "volume": 309,
          "status": "danger",
          "delta": -38.69,
          "series": [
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
              "value": 78.57,
              "target": 95,
              "volume": 196
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 56.31,
              "target": 95,
              "volume": 309
            }
          ]
        },
        "fv_expreso": {
          "value": 74.62,
          "target": 90,
          "volume": 309,
          "status": "danger",
          "delta": -15.38,
          "series": [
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
              "value": 86.49,
              "target": 90,
              "volume": 184
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 90.48,
              "target": 90,
              "volume": 199
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 82.24,
              "target": 90,
              "volume": 234
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 86.43,
              "target": 90,
              "volume": 220
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 87.83,
              "target": 90,
              "volume": 196
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 74.62,
              "target": 90,
              "volume": 309
            }
          ]
        },
        "volume": 5667,
        "q": {
          "total": 5667,
          "paq_ar": 5049,
          "pas": 618,
          "expreso": 309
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
          "value": 97.09,
          "target": 95,
          "delta": 2.09,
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
          "volume": 26073
        },
        "fv_paqar": {
          "value": 89.19,
          "target": 90,
          "delta": -0.81,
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
          "volume": 26073
        },
        "sla_pas": {
          "value": 91.6,
          "target": 95,
          "delta": -3.4,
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
          "volume": 7451
        },
        "fv_pas": {
          "value": 73.12,
          "target": 90,
          "delta": -16.88,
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
          "volume": 7451
        },
        "sla_expreso": {
          "value": 81.15,
          "target": 95,
          "volume": 1300,
          "status": "danger",
          "delta": -13.85
        },
        "fv_expreso": {
          "value": 84.28,
          "target": 90,
          "volume": 1300,
          "status": "danger",
          "delta": -5.72
        },
        "volume": 33524,
        "q": {
          "total": 33524,
          "paq_ar": 26073,
          "pas": 7451,
          "expreso": 1300
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.71,
          "target": 95,
          "delta": 1.71,
          "status": "ok",
          "series": [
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
              "value": 96.75,
              "target": 95,
              "volume": 3722
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 96.23,
              "target": 95,
              "volume": 4673
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.71,
              "target": 95,
              "volume": 4624
            }
          ],
          "volume": 4624
        },
        "fv_paqar": {
          "value": 88.07,
          "target": 90,
          "delta": -1.93,
          "status": "warning",
          "series": [
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 90.12,
              "target": 90,
              "volume": 4342
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 89.49,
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
              "value": 88.65,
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
              "value": 90.84,
              "target": 90,
              "volume": 3810
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 90.39,
              "target": 90,
              "volume": 3722
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 89.74,
              "target": 90,
              "volume": 4673
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 88.07,
              "target": 90,
              "volume": 4624
            }
          ],
          "volume": 4624
        },
        "sla_pas": {
          "value": 92.54,
          "target": 95,
          "delta": -2.46,
          "status": "warning",
          "series": [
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
              "value": 92.02,
              "target": 95,
              "volume": 1426
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 85.2,
              "target": 95,
              "volume": 1280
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
              "volume": 1329
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 86.31,
              "target": 95,
              "volume": 1256
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 82.65,
              "target": 95,
              "volume": 1113
            }
          ],
          "volume": 1113
        },
        "fv_pas": {
          "value": 77.72,
          "target": 90,
          "delta": -12.28,
          "status": "danger",
          "series": [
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
              "value": 74.66,
              "target": 90,
              "volume": 1426
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 70.68,
              "target": 90,
              "volume": 1280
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
              "value": 81.28,
              "target": 90,
              "volume": 1329
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 74.68,
              "target": 90,
              "volume": 1256
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 80.56,
              "target": 90,
              "volume": 1113
            }
          ],
          "volume": 1113
        },
        "sla_expreso": {
          "value": 71.62,
          "target": 95,
          "volume": 222,
          "status": "danger",
          "delta": -23.38,
          "series": [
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
              "value": 86.26,
              "target": 95,
              "volume": 262
            },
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
              "value": 71.62,
              "target": 95,
              "volume": 222
            }
          ]
        },
        "fv_expreso": {
          "value": 80.7,
          "target": 90,
          "volume": 222,
          "status": "danger",
          "delta": -9.3,
          "series": [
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
              "value": 84.02,
              "target": 90,
              "volume": 227
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 90.45,
              "target": 90,
              "volume": 262
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 84.8,
              "target": 90,
              "volume": 209
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 80.7,
              "target": 90,
              "volume": 222
            }
          ]
        },
        "volume": 5737,
        "q": {
          "total": 5737,
          "paq_ar": 4624,
          "pas": 1113,
          "expreso": 222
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
          "value": 97.53,
          "target": 95,
          "delta": 2.53,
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
          "volume": 31375
        },
        "fv_paqar": {
          "value": 88.09,
          "target": 90,
          "delta": -1.91,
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
          "volume": 31375
        },
        "sla_pas": {
          "value": 95.73,
          "target": 95,
          "delta": 0.73,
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
          "volume": 7836
        },
        "fv_pas": {
          "value": 67.52,
          "target": 90,
          "delta": -22.48,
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
          "volume": 7836
        },
        "sla_expreso": {
          "value": 86.46,
          "target": 95,
          "volume": 2408,
          "status": "danger",
          "delta": -8.54
        },
        "fv_expreso": {
          "value": 81.42,
          "target": 90,
          "volume": 2408,
          "status": "danger",
          "delta": -8.58
        },
        "volume": 39211,
        "q": {
          "total": 39211,
          "paq_ar": 31375,
          "pas": 7836,
          "expreso": 2408
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.09,
          "target": 95,
          "delta": 1.09,
          "status": "ok",
          "series": [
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
              "value": 97.6,
              "target": 95,
              "volume": 4547
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 98.06,
              "target": 95,
              "volume": 5298
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.09,
              "target": 95,
              "volume": 5812
            }
          ],
          "volume": 5812
        },
        "fv_paqar": {
          "value": 87.55,
          "target": 90,
          "delta": -2.45,
          "status": "warning",
          "series": [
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
              "value": 88.08,
              "target": 90,
              "volume": 4277
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.4,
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
              "value": 88.06,
              "target": 90,
              "volume": 5655
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 88.03,
              "target": 90,
              "volume": 4575
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 88.4,
              "target": 90,
              "volume": 4547
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.67,
              "target": 90,
              "volume": 5298
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.55,
              "target": 90,
              "volume": 5812
            }
          ],
          "volume": 5812
        },
        "sla_pas": {
          "value": 94.68,
          "target": 95,
          "delta": -0.32,
          "status": "warning",
          "series": [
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
              "value": 94.56,
              "target": 95,
              "volume": 813
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 94.31,
              "target": 95,
              "volume": 1376
            }
          ],
          "volume": 1376
        },
        "fv_pas": {
          "value": 70.78,
          "target": 90,
          "delta": -19.22,
          "status": "danger",
          "series": [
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
              "value": 67.61,
              "target": 90,
              "volume": 813
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 77.28,
              "target": 90,
              "volume": 1376
            }
          ],
          "volume": 1376
        },
        "sla_expreso": {
          "value": 76.71,
          "target": 95,
          "volume": 438,
          "status": "danger",
          "delta": -18.29,
          "series": [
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
              "value": 91.49,
              "target": 95,
              "volume": 423
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 91.13,
              "target": 95,
              "volume": 406
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 76.71,
              "target": 95,
              "volume": 438
            }
          ]
        },
        "fv_expreso": {
          "value": 81,
          "target": 90,
          "volume": 438,
          "status": "danger",
          "delta": -9,
          "series": [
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
              "value": 78.97,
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
              "value": 84.54,
              "target": 90,
              "volume": 346
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 82.81,
              "target": 90,
              "volume": 454
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 79.57,
              "target": 90,
              "volume": 423
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 81.5,
              "target": 90,
              "volume": 406
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 81,
              "target": 90,
              "volume": 438
            }
          ]
        },
        "volume": 7188,
        "q": {
          "total": 7188,
          "paq_ar": 5812,
          "pas": 1376,
          "expreso": 438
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
          "value": 95.72,
          "target": 95,
          "delta": 0.72,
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
          "volume": 12181
        },
        "fv_paqar": {
          "value": 84.56,
          "target": 90,
          "delta": -5.44,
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
          "volume": 12181
        },
        "sla_pas": {
          "value": 86.52,
          "target": 95,
          "delta": -8.48,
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
          "volume": 230
        },
        "fv_pas": {
          "value": 70.87,
          "target": 90,
          "delta": -19.13,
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
          "volume": 230
        },
        "sla_expreso": {
          "value": 57.11,
          "target": 95,
          "volume": 380,
          "status": "danger",
          "delta": -37.89
        },
        "fv_expreso": {
          "value": 81.05,
          "target": 90,
          "volume": 380,
          "status": "danger",
          "delta": -8.95
        },
        "volume": 12411,
        "q": {
          "total": 12411,
          "paq_ar": 12181,
          "pas": 230,
          "expreso": 380
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.36,
          "target": 95,
          "delta": 1.36,
          "status": "ok",
          "series": [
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
              "value": 96.52,
              "target": 95,
              "volume": 1724
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 96.88,
              "target": 95,
              "volume": 2022
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.36,
              "target": 95,
              "volume": 2171
            }
          ],
          "volume": 2171
        },
        "fv_paqar": {
          "value": 83.83,
          "target": 90,
          "delta": -6.17,
          "status": "danger",
          "series": [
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
              "value": 85.22,
              "target": 90,
              "volume": 2139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 82.45,
              "target": 90,
              "volume": 2232
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 87.48,
              "target": 90,
              "volume": 1893
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 85.46,
              "target": 90,
              "volume": 1724
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 83.65,
              "target": 90,
              "volume": 2022
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 83.83,
              "target": 90,
              "volume": 2171
            }
          ],
          "volume": 2171
        },
        "sla_pas": {
          "value": 94.87,
          "target": 95,
          "delta": -0.13,
          "status": "warning",
          "series": [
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
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 79.17,
              "target": 95,
              "volume": 78
            }
          ],
          "volume": 78
        },
        "fv_pas": {
          "value": 69.23,
          "target": 90,
          "delta": -20.77,
          "status": "danger",
          "series": [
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
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 88.55,
              "target": 90,
              "volume": 78
            }
          ],
          "volume": 78
        },
        "sla_expreso": {
          "value": 59.72,
          "target": 95,
          "volume": 72,
          "status": "danger",
          "delta": -35.28,
          "series": [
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
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 59.72,
              "target": 95,
              "volume": 72
            }
          ]
        },
        "fv_expreso": {
          "value": 66.67,
          "target": 90,
          "volume": 72,
          "status": "danger",
          "delta": -23.33,
          "series": [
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
              "value": 84.21,
              "target": 90,
              "volume": 70
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 94.59,
              "target": 90,
              "volume": 71
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 83.33,
              "target": 90,
              "volume": 63
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 66.67,
              "target": 90,
              "volume": 72
            }
          ]
        },
        "volume": 2249,
        "q": {
          "total": 2249,
          "paq_ar": 2171,
          "pas": 78,
          "expreso": 72
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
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
          96.58,
          27307
        ],
        [
          "3 Dic",
          96.34,
          22199
        ],
        [
          "4 Dic",
          96.52,
          22207
        ],
        [
          "9 Dic",
          96.68,
          26160
        ],
        [
          "10 Dic",
          95.98,
          27935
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
          "25 Nov",
          88.47,
          25159
        ],
        [
          "26 Nov",
          88.65,
          20920
        ],
        [
          "27 Nov",
          88.55,
          19528
        ],
        [
          "30 Nov",
          88.17,
          20844
        ],
        [
          "1 Dic",
          88.38,
          26175
        ],
        [
          "2 Dic",
          88.31,
          27307
        ],
        [
          "3 Dic",
          88.84,
          22199
        ],
        [
          "4 Dic",
          88.59,
          22207
        ],
        [
          "9 Dic",
          88.83,
          26160
        ],
        [
          "10 Dic",
          88.16,
          27935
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
          8086
        ],
        [
          "1 Dic",
          93.72,
          7391
        ],
        [
          "2 Dic",
          90.28,
          7288
        ],
        [
          "3 Dic",
          89.11,
          8161
        ],
        [
          "4 Dic",
          91.24,
          6557
        ],
        [
          "9 Dic",
          91.03,
          5854
        ],
        [
          "10 Dic",
          91.98,
          5655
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
          63.42,
          8086
        ],
        [
          "1 Dic",
          66.34,
          7391
        ],
        [
          "2 Dic",
          65.88,
          7288
        ],
        [
          "3 Dic",
          68.42,
          8161
        ],
        [
          "4 Dic",
          69.64,
          6557
        ],
        [
          "9 Dic",
          67.83,
          5854
        ],
        [
          "10 Dic",
          71.65,
          5655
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
          82.25,
          1442
        ],
        [
          "9 Dic",
          82.63,
          1295
        ],
        [
          "10 Dic",
          66.56,
          1534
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
          "25 Nov",
          84.64,
          1140
        ],
        [
          "26 Nov",
          84.81,
          988
        ],
        [
          "27 Nov",
          85.58,
          1774
        ],
        [
          "30 Nov",
          82.61,
          1262
        ],
        [
          "1 Dic",
          82.65,
          1093
        ],
        [
          "2 Dic",
          86.11,
          1239
        ],
        [
          "3 Dic",
          84.28,
          1463
        ],
        [
          "4 Dic",
          85.86,
          1442
        ],
        [
          "9 Dic",
          85.26,
          1295
        ],
        [
          "10 Dic",
          81.58,
          1534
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
      "latest": 2.97,
      "prev": 2.86,
      "delta": 0.11,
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
          2.97
        ]
      ]
    },
    "lt_expreso": {
      "latest": 2.2,
      "prev": 2.21,
      "delta": -0.01,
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
          2.2
        ]
      ]
    },
    "volumen_impuesto": {
      "mes_total": 913957,
      "mes_prev": 2419975,
      "mes_delta_pct": -62.2,
      "mes_clasico": 847577,
      "mes_expreso": 42470,
      "mes_nd": 23910,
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
          913957
        ]
      ],
      "dia_op_nro": 6,
      "dia_total": 143822,
      "dia_prev": 301555,
      "dia_delta_pct": -52.3,
      "dia_clasico": 134087,
      "dia_expreso": 6394,
      "dia_nd": 3341,
      "dia_series": [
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
        ],
        [
          "Día 6",
          143822
        ]
      ]
    }
  }
};