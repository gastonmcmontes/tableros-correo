window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "17/12/2026 10:40 hs",
  "lastSyncMoment": "17/12/2026 12:19 hs",
  "lastUpdate": "17/12/2026 10:40 hs",
  "pureDayLabel": "Día Hábil Anterior (16/12/2026)",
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
      "totalVolume": 333410,
      "vencidos": 333410,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 333410,
        "paq_ar": 266183,
        "pas": 67227,
        "expreso": 15021
      },
      "sla_paqar": {
        "value": 95.97,
        "target": 95,
        "volume": 266183,
        "status": "ok",
        "delta": 0.97,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 97.31,
        "target": 95,
        "delta": 2.31,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 73.48,
        "target": 95,
        "volume": 15021,
        "status": "danger",
        "delta": -21.52
      },
      "fv_expreso": {
        "value": 85.13,
        "target": 90,
        "volume": 15021,
        "status": "danger",
        "delta": -4.87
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
        "volume": 67227,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 67227,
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
      "periodDetail": "16/12/2026 (Última jornada cerrada)",
      "totalVolume": 46452,
      "vencidos": 46452,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 46452,
        "paq_ar": 40054,
        "pas": 6398,
        "expreso": 1418
      },
      "sla_paqar": {
        "value": 94.82,
        "target": 95,
        "volume": 40054,
        "status": "warning",
        "delta": -0.18,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 96.08,
        "target": 95,
        "delta": 1.08,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 60.58,
        "target": 95,
        "volume": 1418,
        "status": "danger",
        "delta": -34.42
      },
      "fv_expreso": {
        "value": 81.54,
        "target": 90,
        "volume": 1418,
        "status": "danger",
        "delta": -8.46
      },
      "fv_paqar": {
        "value": 88.43,
        "target": 90,
        "volume": 24295,
        "status": "warning",
        "delta": -1.57
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 6398,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 6398,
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
          "value": 96.21,
          "target": 95,
          "delta": 1.21,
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
          "volume": 44376
        },
        "fv_paqar": {
          "value": 90.73,
          "target": 90,
          "delta": 0.73,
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
          "volume": 44376
        },
        "sla_pas": {
          "value": 80.38,
          "target": 95,
          "delta": -14.62,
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
          "volume": 9920
        },
        "fv_pas": {
          "value": 74.17,
          "target": 90,
          "delta": -15.83,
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
          "volume": 9920
        },
        "sla_expreso": {
          "value": 67.94,
          "target": 95,
          "volume": 1890,
          "status": "danger",
          "delta": -27.06
        },
        "fv_expreso": {
          "value": 87.69,
          "target": 90,
          "volume": 1890,
          "status": "warning",
          "delta": -2.31
        },
        "volume": 54296,
        "q": {
          "total": 54296,
          "paq_ar": 44376,
          "pas": 9920,
          "expreso": 1890
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.57,
          "target": 95,
          "delta": 0.57,
          "status": "ok",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 97.42,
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
              "value": 96.12,
              "target": 95,
              "volume": 4299
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 95.98,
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
              "value": 95.57,
              "target": 95,
              "volume": 6885
            }
          ],
          "volume": 6885
        },
        "fv_paqar": {
          "value": 91.22,
          "target": 90,
          "delta": 1.22,
          "status": "ok",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 90.62,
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
              "value": 90.27,
              "target": 90,
              "volume": 3618
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 91.22,
              "target": 90,
              "volume": 3664
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 91.07,
              "target": 90,
              "volume": 4299
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 90.82,
              "target": 90,
              "volume": 4805
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 91.19,
              "target": 90,
              "volume": 4010
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 90.44,
              "target": 90,
              "volume": 3916
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.26,
              "target": 90,
              "volume": 4563
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 91.22,
              "target": 90,
              "volume": 6885
            }
          ],
          "volume": 6885
        },
        "sla_pas": {
          "value": 77.44,
          "target": 95,
          "delta": -17.56,
          "status": "danger",
          "series": [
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
              "value": 88.51,
              "target": 95,
              "volume": 1205
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 67.62,
              "target": 95,
              "volume": 1046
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
              "value": 80.66,
              "target": 95,
              "volume": 701
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 75.57,
              "target": 95,
              "volume": 1039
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
              "value": 75.06,
              "target": 95,
              "volume": 1089
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 83.4,
              "target": 95,
              "volume": 1095
            }
          ],
          "volume": 1095
        },
        "fv_pas": {
          "value": 71.87,
          "target": 90,
          "delta": -18.13,
          "status": "danger",
          "series": [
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
              "value": 79.48,
              "target": 90,
              "volume": 1205
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 75.2,
              "target": 90,
              "volume": 1046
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
              "volume": 701
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 81.36,
              "target": 90,
              "volume": 1039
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
              "value": 80.06,
              "target": 90,
              "volume": 1089
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 81.69,
              "target": 90,
              "volume": 1095
            }
          ],
          "volume": 1095
        },
        "sla_expreso": {
          "value": 56.98,
          "target": 95,
          "volume": 179,
          "status": "danger",
          "delta": -38.02,
          "series": [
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
            }
          ]
        },
        "fv_expreso": {
          "value": 86.96,
          "target": 90,
          "volume": 179,
          "status": "danger",
          "delta": -3.04,
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 86.17,
              "target": 90,
              "volume": 139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 90.91,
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
              "value": 93.58,
              "target": 90,
              "volume": 166
            },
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
              "value": 89.17,
              "target": 90,
              "volume": 200
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 84.15,
              "target": 90,
              "volume": 149
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 83.42,
              "target": 90,
              "volume": 302
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.46,
              "target": 90,
              "volume": 247
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.96,
              "target": 90,
              "volume": 179
            }
          ]
        },
        "volume": 7980,
        "q": {
          "total": 7980,
          "paq_ar": 6885,
          "pas": 1095,
          "expreso": 179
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
          "value": 95.3,
          "target": 95,
          "delta": 0.3,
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
          "volume": 52313
        },
        "fv_paqar": {
          "value": 88.11,
          "target": 90,
          "delta": -1.89,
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
          "volume": 52313
        },
        "sla_pas": {
          "value": 95.38,
          "target": 95,
          "delta": 0.38,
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
          "volume": 17996
        },
        "fv_pas": {
          "value": 68.29,
          "target": 90,
          "delta": -21.71,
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
          "volume": 17996
        },
        "sla_expreso": {
          "value": 71.11,
          "target": 95,
          "volume": 3063,
          "status": "danger",
          "delta": -23.89
        },
        "fv_expreso": {
          "value": 89.36,
          "target": 90,
          "volume": 3063,
          "status": "warning",
          "delta": -0.64
        },
        "volume": 70309,
        "q": {
          "total": 70309,
          "paq_ar": 52313,
          "pas": 17996,
          "expreso": 3063
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 94.1,
          "target": 95,
          "delta": -0.9,
          "status": "warning",
          "series": [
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
              "value": 95.65,
              "target": 95,
              "volume": 4344
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 95.82,
              "target": 95,
              "volume": 4308
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 95.56,
              "target": 95,
              "volume": 5230
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96,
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
              "value": 94.1,
              "target": 95,
              "volume": 8006
            }
          ],
          "volume": 8006
        },
        "fv_paqar": {
          "value": 88.1,
          "target": 90,
          "delta": -1.9,
          "status": "warning",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 88.31,
              "target": 90,
              "volume": 5218
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 89.17,
              "target": 90,
              "volume": 5378
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 87.15,
              "target": 90,
              "volume": 4344
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.58,
              "target": 90,
              "volume": 4308
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.84,
              "target": 90,
              "volume": 5230
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 89.03,
              "target": 90,
              "volume": 5474
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 88.3,
              "target": 90,
              "volume": 4881
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 88.95,
              "target": 90,
              "volume": 4722
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 87.92,
              "target": 90,
              "volume": 4752
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 88.1,
              "target": 90,
              "volume": 8006
            }
          ],
          "volume": 8006
        },
        "sla_pas": {
          "value": 93.22,
          "target": 95,
          "delta": -1.78,
          "status": "warning",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 93.88,
              "target": 95,
              "volume": 1861
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 85.66,
              "target": 95,
              "volume": 1081
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 86.85,
              "target": 95,
              "volume": 2655
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 93.25,
              "target": 95,
              "volume": 1447
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 94.32,
              "target": 95,
              "volume": 1753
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
              "volume": 1757
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 95.23,
              "target": 95,
              "volume": 2138
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 95.99,
              "target": 95,
              "volume": 1987
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 91.5,
              "target": 95,
              "volume": 1844
            }
          ],
          "volume": 1844
        },
        "fv_pas": {
          "value": 68.71,
          "target": 90,
          "delta": -21.29,
          "status": "danger",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 68.7,
              "target": 90,
              "volume": 1861
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 64.08,
              "target": 90,
              "volume": 1081
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 70.22,
              "target": 90,
              "volume": 2655
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 76.19,
              "target": 90,
              "volume": 1447
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 68.43,
              "target": 90,
              "volume": 1753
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
              "value": 70.4,
              "target": 90,
              "volume": 1757
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 72,
              "target": 90,
              "volume": 2138
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 70.69,
              "target": 90,
              "volume": 1987
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.74,
              "target": 90,
              "volume": 1844
            }
          ],
          "volume": 1844
        },
        "sla_expreso": {
          "value": 51.94,
          "target": 95,
          "volume": 283,
          "status": "danger",
          "delta": -43.06,
          "series": [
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
            }
          ]
        },
        "fv_expreso": {
          "value": 95.77,
          "target": 90,
          "volume": 283,
          "status": "ok",
          "delta": 5.77,
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 81.48,
              "target": 90,
              "volume": 220
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 90.63,
              "target": 90,
              "volume": 255
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 86.25,
              "target": 90,
              "volume": 278
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.39,
              "target": 90,
              "volume": 300
            },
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
              "value": 90,
              "target": 90,
              "volume": 293
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 89.76,
              "target": 90,
              "volume": 241
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 93.05,
              "target": 90,
              "volume": 576
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 92.36,
              "target": 90,
              "volume": 340
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 95.77,
              "target": 90,
              "volume": 283
            }
          ]
        },
        "volume": 9850,
        "q": {
          "total": 9850,
          "paq_ar": 8006,
          "pas": 1844,
          "expreso": 283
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
          "value": 95.36,
          "target": 95,
          "delta": 0.36,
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
          "volume": 48664
        },
        "fv_paqar": {
          "value": 88.19,
          "target": 90,
          "delta": -1.81,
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
          "volume": 48664
        },
        "sla_pas": {
          "value": 84.2,
          "target": 95,
          "delta": -10.8,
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
          "volume": 13914
        },
        "fv_pas": {
          "value": 62.39,
          "target": 90,
          "delta": -27.61,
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
          "volume": 13914
        },
        "sla_expreso": {
          "value": 67.16,
          "target": 95,
          "volume": 2570,
          "status": "danger",
          "delta": -27.84
        },
        "fv_expreso": {
          "value": 82.94,
          "target": 90,
          "volume": 2570,
          "status": "danger",
          "delta": -7.06
        },
        "volume": 62578,
        "q": {
          "total": 62578,
          "paq_ar": 48664,
          "pas": 13914,
          "expreso": 2570
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 94.04,
          "target": 95,
          "delta": -0.96,
          "status": "warning",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 93.56,
              "target": 95,
              "volume": 4613
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 94.86,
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
              "value": 96.09,
              "target": 95,
              "volume": 4242
            },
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
              "value": 96.49,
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
              "value": 94.54,
              "target": 95,
              "volume": 5714
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 94.04,
              "target": 95,
              "volume": 7059
            }
          ],
          "volume": 7059
        },
        "fv_paqar": {
          "value": 87.05,
          "target": 90,
          "delta": -2.95,
          "status": "warning",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 88.3,
              "target": 90,
              "volume": 4613
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.48,
              "target": 90,
              "volume": 4899
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 88.73,
              "target": 90,
              "volume": 3959
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 89.62,
              "target": 90,
              "volume": 4242
            },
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
              "value": 87.33,
              "target": 90,
              "volume": 5049
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 87.73,
              "target": 90,
              "volume": 4213
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 88.39,
              "target": 90,
              "volume": 4278
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.69,
              "target": 90,
              "volume": 5714
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.05,
              "target": 90,
              "volume": 7059
            }
          ],
          "volume": 7059
        },
        "sla_pas": {
          "value": 80.53,
          "target": 95,
          "delta": -14.47,
          "status": "danger",
          "series": [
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
              "value": 65.07,
              "target": 95,
              "volume": 1909
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 87.81,
              "target": 95,
              "volume": 1647
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 82.31,
              "target": 95,
              "volume": 1337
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
              "value": 68.35,
              "target": 95,
              "volume": 1348
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 81.39,
              "target": 95,
              "volume": 1240
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 73.02,
              "target": 95,
              "volume": 1041
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 75.59,
              "target": 95,
              "volume": 1238
            }
          ],
          "volume": 1238
        },
        "fv_pas": {
          "value": 65.59,
          "target": 90,
          "delta": -24.41,
          "status": "danger",
          "series": [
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
              "value": 64.3,
              "target": 90,
              "volume": 1909
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 62.82,
              "target": 90,
              "volume": 1647
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 55.63,
              "target": 90,
              "volume": 1337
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
              "value": 54.73,
              "target": 90,
              "volume": 1348
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 56.96,
              "target": 90,
              "volume": 1240
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 65.12,
              "target": 90,
              "volume": 1041
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 59.92,
              "target": 90,
              "volume": 1238
            }
          ],
          "volume": 1238
        },
        "sla_expreso": {
          "value": 63.31,
          "target": 95,
          "volume": 278,
          "status": "danger",
          "delta": -31.69,
          "series": [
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
              "value": 57.1,
              "target": 95,
              "volume": 310
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 63.31,
              "target": 95,
              "volume": 278
            }
          ]
        },
        "fv_expreso": {
          "value": 71.2,
          "target": 90,
          "volume": 278,
          "status": "danger",
          "delta": -18.8,
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 86.61,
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
              "value": 86.21,
              "target": 90,
              "volume": 220
            },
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
              "value": 77.45,
              "target": 90,
              "volume": 309
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 81.68,
              "target": 90,
              "volume": 213
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 84.51,
              "target": 90,
              "volume": 427
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 82.69,
              "target": 90,
              "volume": 310
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 71.2,
              "target": 90,
              "volume": 278
            }
          ]
        },
        "volume": 8297,
        "q": {
          "total": 8297,
          "paq_ar": 7059,
          "pas": 1238,
          "expreso": 278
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
          "value": 96.38,
          "target": 95,
          "delta": 1.38,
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
          "volume": 45696
        },
        "fv_paqar": {
          "value": 89.17,
          "target": 90,
          "delta": -0.83,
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
          "volume": 45696
        },
        "sla_pas": {
          "value": 90.26,
          "target": 95,
          "delta": -4.74,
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
          "volume": 11714
        },
        "fv_pas": {
          "value": 72.47,
          "target": 90,
          "delta": -17.53,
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
          "volume": 11714
        },
        "sla_expreso": {
          "value": 78.39,
          "target": 95,
          "volume": 2443,
          "status": "danger",
          "delta": -16.61
        },
        "fv_expreso": {
          "value": 85.78,
          "target": 90,
          "volume": 2443,
          "status": "danger",
          "delta": -4.22
        },
        "volume": 57410,
        "q": {
          "total": 57410,
          "paq_ar": 45696,
          "pas": 11714,
          "expreso": 2443
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 94.8,
          "target": 95,
          "delta": -0.2,
          "status": "warning",
          "series": [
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
              "value": 95.07,
              "target": 95,
              "volume": 4159
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 94.84,
              "target": 95,
              "volume": 4128
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 94.8,
              "target": 95,
              "volume": 7131
            }
          ],
          "volume": 7131
        },
        "fv_paqar": {
          "value": 88.79,
          "target": 90,
          "delta": -1.21,
          "status": "warning",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 88.63,
              "target": 90,
              "volume": 4536
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 87.96,
              "target": 90,
              "volume": 4708
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 90.76,
              "target": 90,
              "volume": 3810
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 90.19,
              "target": 90,
              "volume": 3722
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 89.44,
              "target": 90,
              "volume": 4673
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.68,
              "target": 90,
              "volume": 4624
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 89.56,
              "target": 90,
              "volume": 4205
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 90,
              "target": 90,
              "volume": 4159
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.62,
              "target": 90,
              "volume": 4128
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 88.79,
              "target": 90,
              "volume": 7131
            }
          ],
          "volume": 7131
        },
        "sla_pas": {
          "value": 82.71,
          "target": 95,
          "delta": -12.29,
          "status": "danger",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 92.02,
              "target": 95,
              "volume": 1430
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 84.97,
              "target": 95,
              "volume": 1287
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
              "value": 84.37,
              "target": 95,
              "volume": 1346
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 86.28,
              "target": 95,
              "volume": 1259
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 82.71,
              "target": 95,
              "volume": 1132
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 78.04,
              "target": 95,
              "volume": 939
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 90.66,
              "target": 95,
              "volume": 1294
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
              "value": 78.38,
              "target": 95,
              "volume": 862
            }
          ],
          "volume": 862
        },
        "fv_pas": {
          "value": 69.37,
          "target": 90,
          "delta": -20.63,
          "status": "danger",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 74.72,
              "target": 90,
              "volume": 1430
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 70.28,
              "target": 90,
              "volume": 1287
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
              "value": 81.05,
              "target": 90,
              "volume": 1346
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 74.7,
              "target": 90,
              "volume": 1259
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 80.65,
              "target": 90,
              "volume": 1132
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 75.24,
              "target": 90,
              "volume": 939
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 65.67,
              "target": 90,
              "volume": 1294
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
              "value": 78.67,
              "target": 90,
              "volume": 862
            }
          ],
          "volume": 862
        },
        "sla_expreso": {
          "value": 71.49,
          "target": 95,
          "volume": 221,
          "status": "danger",
          "delta": -23.51,
          "series": [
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
              "value": 78.63,
              "target": 95,
              "volume": 468
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 71.54,
              "target": 95,
              "volume": 246
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 71.49,
              "target": 95,
              "volume": 221
            }
          ]
        },
        "fv_expreso": {
          "value": 89.74,
          "target": 90,
          "volume": 221,
          "status": "warning",
          "delta": -0.26,
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 80.39,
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
              "value": 84.12,
              "target": 90,
              "volume": 227
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 89.13,
              "target": 90,
              "volume": 262
            },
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
              "value": 79.22,
              "target": 90,
              "volume": 222
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 87.39,
              "target": 90,
              "volume": 208
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 89.3,
              "target": 90,
              "volume": 468
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.64,
              "target": 90,
              "volume": 246
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 89.74,
              "target": 90,
              "volume": 221
            }
          ]
        },
        "volume": 7993,
        "q": {
          "total": 7993,
          "paq_ar": 7131,
          "pas": 862,
          "expreso": 221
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
          "value": 96.55,
          "target": 95,
          "delta": 1.55,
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
          "volume": 54334
        },
        "fv_paqar": {
          "value": 88.2,
          "target": 90,
          "delta": -1.8,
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
          "volume": 54334
        },
        "sla_pas": {
          "value": 94.68,
          "target": 95,
          "delta": -0.32,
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
          "volume": 13100
        },
        "fv_pas": {
          "value": 67.75,
          "target": 90,
          "delta": -22.25,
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
          "volume": 13100
        },
        "sla_expreso": {
          "value": 80.87,
          "target": 95,
          "volume": 4386,
          "status": "danger",
          "delta": -14.13
        },
        "fv_expreso": {
          "value": 82.79,
          "target": 90,
          "volume": 4386,
          "status": "danger",
          "delta": -7.21
        },
        "volume": 67434,
        "q": {
          "total": 67434,
          "paq_ar": 54334,
          "pas": 13100,
          "expreso": 4386
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.05,
          "target": 95,
          "delta": 0.05,
          "status": "ok",
          "series": [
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
              "value": 98.17,
              "target": 95,
              "volume": 5298
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.8,
              "target": 95,
              "volume": 5812
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.79,
              "target": 95,
              "volume": 4855
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 95,
              "target": 95,
              "volume": 4902
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 93.31,
              "target": 95,
              "volume": 5398
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 95.05,
              "target": 95,
              "volume": 7804
            }
          ],
          "volume": 7804
        },
        "fv_paqar": {
          "value": 88.01,
          "target": 90,
          "delta": -1.99,
          "status": "warning",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 87.83,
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
              "value": 87.99,
              "target": 90,
              "volume": 4575
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 88.36,
              "target": 90,
              "volume": 4547
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.68,
              "target": 90,
              "volume": 5298
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.37,
              "target": 90,
              "volume": 5812
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 88.53,
              "target": 90,
              "volume": 4855
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 88.78,
              "target": 90,
              "volume": 4902
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.72,
              "target": 90,
              "volume": 5398
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 88.01,
              "target": 90,
              "volume": 7804
            }
          ],
          "volume": 7804
        },
        "sla_pas": {
          "value": 93.87,
          "target": 95,
          "delta": -1.13,
          "status": "warning",
          "series": [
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
              "value": 94.67,
              "target": 95,
              "volume": 814
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 94.32,
              "target": 95,
              "volume": 1381
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 94.16,
              "target": 95,
              "volume": 1232
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 78.36,
              "target": 95,
              "volume": 1322
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 91.04,
              "target": 95,
              "volume": 1400
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 90.92,
              "target": 95,
              "volume": 1304
            }
          ],
          "volume": 1304
        },
        "fv_pas": {
          "value": 68.1,
          "target": 90,
          "delta": -21.9,
          "status": "danger",
          "series": [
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
              "value": 67.77,
              "target": 90,
              "volume": 814
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 77.41,
              "target": 90,
              "volume": 1381
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 65.92,
              "target": 90,
              "volume": 1232
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 71.01,
              "target": 90,
              "volume": 1322
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 72.33,
              "target": 90,
              "volume": 1400
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 77.13,
              "target": 90,
              "volume": 1304
            }
          ],
          "volume": 1304
        },
        "sla_expreso": {
          "value": 61.21,
          "target": 95,
          "volume": 397,
          "status": "danger",
          "delta": -33.79,
          "series": [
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
              "value": 79.4,
              "target": 95,
              "volume": 772
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 61.62,
              "target": 95,
              "volume": 469
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 61.21,
              "target": 95,
              "volume": 397
            }
          ]
        },
        "fv_expreso": {
          "value": 75.8,
          "target": 90,
          "volume": 397,
          "status": "danger",
          "delta": -14.2,
          "series": [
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
              "value": 84.62,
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
              "value": 82.35,
              "target": 90,
              "volume": 406
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 83.21,
              "target": 90,
              "volume": 438
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 85.14,
              "target": 90,
              "volume": 340
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 87.21,
              "target": 90,
              "volume": 772
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 82.84,
              "target": 90,
              "volume": 469
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 75.8,
              "target": 90,
              "volume": 397
            }
          ]
        },
        "volume": 9108,
        "q": {
          "total": 9108,
          "paq_ar": 7804,
          "pas": 1304,
          "expreso": 397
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
          "value": 96.12,
          "target": 95,
          "delta": 1.12,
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
          "volume": 20800
        },
        "fv_paqar": {
          "value": 85.02,
          "target": 90,
          "delta": -4.98,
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
          "volume": 20800
        },
        "sla_pas": {
          "value": 88.68,
          "target": 95,
          "delta": -6.32,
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
          "volume": 583
        },
        "fv_pas": {
          "value": 61.75,
          "target": 90,
          "delta": -28.25,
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
          "volume": 583
        },
        "sla_expreso": {
          "value": 58,
          "target": 95,
          "volume": 669,
          "status": "danger",
          "delta": -37
        },
        "fv_expreso": {
          "value": 80.97,
          "target": 90,
          "volume": 669,
          "status": "danger",
          "delta": -9.03
        },
        "volume": 21383,
        "q": {
          "total": 21383,
          "paq_ar": 20800,
          "pas": 583,
          "expreso": 669
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.24,
          "target": 95,
          "delta": 1.24,
          "status": "ok",
          "series": [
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
              "value": 96.64,
              "target": 95,
              "volume": 2232
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 91.71,
              "target": 95,
              "volume": 1893
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 96.69,
              "target": 95,
              "volume": 1724
            },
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
              "value": 96.64,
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
              "value": 96.24,
              "target": 95,
              "volume": 3169
            }
          ],
          "volume": 3169
        },
        "fv_paqar": {
          "value": 86.83,
          "target": 90,
          "delta": -3.17,
          "status": "danger",
          "series": [
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 85.19,
              "target": 90,
              "volume": 2139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 82.84,
              "target": 90,
              "volume": 2232
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 87.4,
              "target": 90,
              "volume": 1893
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 85.57,
              "target": 90,
              "volume": 1724
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 84.13,
              "target": 90,
              "volume": 2022
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 84.65,
              "target": 90,
              "volume": 2171
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 87.24,
              "target": 90,
              "volume": 1776
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 82.03,
              "target": 90,
              "volume": 1691
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 83.53,
              "target": 90,
              "volume": 1983
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.83,
              "target": 90,
              "volume": 3169
            }
          ],
          "volume": 3169
        },
        "sla_pas": {
          "value": 78.18,
          "target": 95,
          "delta": -16.82,
          "status": "danger",
          "series": [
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
              "value": 87.75,
              "target": 95,
              "volume": 55
            }
          ],
          "volume": 55
        },
        "fv_pas": {
          "value": 69.09,
          "target": 90,
          "delta": -20.91,
          "status": "danger",
          "series": [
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
              "value": 48.17,
              "target": 90,
              "volume": 55
            }
          ],
          "volume": 55
        },
        "sla_expreso": {
          "value": 55,
          "target": 95,
          "volume": 60,
          "status": "danger",
          "delta": -40,
          "series": [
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
            }
          ]
        },
        "fv_expreso": {
          "value": 73.68,
          "target": 90,
          "volume": 60,
          "status": "danger",
          "delta": -16.32,
          "series": [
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
              "value": 63.64,
              "target": 90,
              "volume": 51
            },
            {
              "dateLabel": "3 Dic",
              "isoDate": "2026-12-03",
              "value": 85,
              "target": 90,
              "volume": 70
            },
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 94.87,
              "target": 90,
              "volume": 71
            },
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
              "value": 79.49,
              "target": 90,
              "volume": 72
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 89.29,
              "target": 90,
              "volume": 56
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 77.78,
              "target": 90,
              "volume": 109
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 66.67,
              "target": 90,
              "volume": 64
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 73.68,
              "target": 90,
              "volume": 60
            }
          ]
        },
        "volume": 3224,
        "q": {
          "total": 3224,
          "paq_ar": 3169,
          "pas": 55,
          "expreso": 60
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
        [
          "1 Dic",
          96.81,
          26175
        ],
        [
          "2 Dic",
          96.59,
          27307
        ],
        [
          "3 Dic",
          96.35,
          22199
        ],
        [
          "4 Dic",
          96.54,
          22207
        ],
        [
          "9 Dic",
          96.79,
          26160
        ],
        [
          "10 Dic",
          96.3,
          27935
        ],
        [
          "11 Dic",
          96.86,
          23940
        ],
        [
          "14 Dic",
          95.03,
          23668
        ],
        [
          "15 Dic",
          94.29,
          26538
        ],
        [
          "16 Dic",
          94.82,
          40054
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
          "1 Dic",
          88.34,
          26175
        ],
        [
          "2 Dic",
          88.31,
          27307
        ],
        [
          "3 Dic",
          88.78,
          22199
        ],
        [
          "4 Dic",
          88.51,
          22207
        ],
        [
          "9 Dic",
          88.79,
          26160
        ],
        [
          "10 Dic",
          88.03,
          27935
        ],
        [
          "11 Dic",
          88.86,
          23940
        ],
        [
          "14 Dic",
          88.75,
          23668
        ],
        [
          "15 Dic",
          88.44,
          26538
        ],
        [
          "16 Dic",
          88.43,
          40054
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
          "1 Dic",
          93.72,
          7399
        ],
        [
          "2 Dic",
          90.27,
          7324
        ],
        [
          "3 Dic",
          89,
          8174
        ],
        [
          "4 Dic",
          91.18,
          6582
        ],
        [
          "9 Dic",
          90.99,
          5882
        ],
        [
          "10 Dic",
          92.01,
          5772
        ],
        [
          "11 Dic",
          88.32,
          6236
        ],
        [
          "14 Dic",
          90.93,
          6712
        ],
        [
          "15 Dic",
          84.51,
          6681
        ],
        [
          "16 Dic",
          86.65,
          6398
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
          "1 Dic",
          66.39,
          7399
        ],
        [
          "2 Dic",
          65.96,
          7324
        ],
        [
          "3 Dic",
          68.34,
          8174
        ],
        [
          "4 Dic",
          69.51,
          6582
        ],
        [
          "9 Dic",
          67.82,
          5882
        ],
        [
          "10 Dic",
          71.62,
          5772
        ],
        [
          "11 Dic",
          68.86,
          6236
        ],
        [
          "14 Dic",
          68.07,
          6712
        ],
        [
          "15 Dic",
          70.63,
          6681
        ],
        [
          "16 Dic",
          68.62,
          6398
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
          76.71,
          2654
        ],
        [
          "15 Dic",
          61.4,
          1676
        ],
        [
          "16 Dic",
          60.58,
          1418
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
          "1 Dic",
          82.49,
          1093
        ],
        [
          "2 Dic",
          86.18,
          1239
        ],
        [
          "3 Dic",
          84.36,
          1463
        ],
        [
          "4 Dic",
          85.68,
          1442
        ],
        [
          "9 Dic",
          85.64,
          1295
        ],
        [
          "10 Dic",
          83.21,
          1534
        ],
        [
          "11 Dic",
          85.78,
          1207
        ],
        [
          "14 Dic",
          87.43,
          2654
        ],
        [
          "15 Dic",
          85.79,
          1676
        ],
        [
          "16 Dic",
          81.54,
          1418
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
      "latest": 2.95,
      "prev": 2.86,
      "delta": 0.09,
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
          2.95
        ]
      ]
    },
    "lt_expreso": {
      "latest": 2.32,
      "prev": 2.21,
      "delta": 0.11,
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
          2.32
        ]
      ]
    },
    "volumen_impuesto": {
      "mes_total": 1510543,
      "mes_prev": 2419975,
      "mes_delta_pct": -37.6,
      "mes_clasico": 1396339,
      "mes_expreso": 76000,
      "mes_nd": 38204,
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
          1510543
        ]
      ],
      "dia_op_nro": 10,
      "dia_total": 127422,
      "dia_prev": 141754,
      "dia_delta_pct": -10.1,
      "dia_clasico": 114665,
      "dia_expreso": 9313,
      "dia_nd": 3444,
      "dia_series": [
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
        ],
        [
          "Día 7",
          136842
        ],
        [
          "Día 8",
          190568
        ],
        [
          "Día 9",
          141754
        ],
        [
          "Día 10",
          127422
        ]
      ]
    }
  }
};