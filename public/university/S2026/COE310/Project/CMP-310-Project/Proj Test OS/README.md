# Multithreaded Producer-Consumer System with Priority Buffer and Latency Tracking
### CMP-310 Operating Systems - Mini Project, Spring 2026

---

## Overview

This project implements the Producer-Consumer problem using POSIX threads, mutexes, and semaphores in C. The system simulates multiple producer and consumer threads interacting through shared buffers.

This implementation includes:
- Two buffers (normal and priority)
- Latency tracking for each item
- Poison pill termination mechanism

---

## Features

- Multithreading using `pthreadzs`
- Dual-buffer system (normal and priority)
- Semaphore-based synchronization (`empty`, `full`, `empty_p`, `full_p`)
- Mutex-based synchronization for each buffer independently
- Latency calculation using `gettimeofday()`
- Graceful termination using poison pills (`-1`)
- Runtime, throughput, and average latency reporting

---

## Compilation

```
gcc main.c -o main
```

---

## Usage

```
./main <producer_count> <consumer_count> <buffer_size>
```

Each producer thread generates exactly **20 items**, so total items = `producer_count × 20`.

---

## Test Cases

### Valid Runs

**`./main 3 3 10`** - 3 producers, 3 consumers, buffer size 10. Total items: 60.

```
[Producer #1] Produced URGENT item: 49 at index 0
[Producer #2] Produced item: 18 at index 0
[Producer #2] Produced item: 57 at index 1
[Producer #2] Produced item: 80 at index 2
[Producer #2] Produced item: 77 at index 3
[Consumer #2] Consumed item: 18 at index 0 | Latency: 65.088272 micro_s
[Consumer #2] Consumed URGENT item: 49 at index 0 | Latency: 108.957291 micro_s
[Producer #3] Produced item: 40 at index 4
[Producer #3] Produced item: 75 at index 5
[Consumer #1] Consumed item: 57 at index 1 | Latency: 57.935715 micro_s
[Consumer #3] Consumed item: 80 at index 2 | Latency: 56.028366 micro_s
[Consumer #3] Consumed item: 77 at index 3 | Latency: 77.009201 micro_s
[Producer #1] Produced item: 23 at index 6
[Producer #1] Produced item: 90 at index 7
[Producer #1] Produced item: 44 at index 8
[Producer #1] Produced item: 0 at index 9
[Producer #1] Produced item: 8 at index 0
[Producer #1] Produced URGENT item: 89 at index 1
[Producer #1] Produced item: 98 at index 1
[Consumer #1] Consumed item: 40 at index 4 | Latency: 80.108643 micro_s
[Consumer #2] Consumed item: 75 at index 5 | Latency: 72.956085 micro_s
[Consumer #3] Consumed item: 23 at index 6 | Latency: 36.954880 micro_s
[Producer #1] Produced item: 14 at index 2
[Producer #3] Produced item: 19 at index 3
[Consumer #2] Consumed item: 90 at index 7 | Latency: 41.961670 micro_s
[Consumer #1] Consumed URGENT item: 89 at index 1 | Latency: 13.828278 micro_s
[Producer #2] Produced item: 24 at index 4
[Producer #2] Produced URGENT item: 4 at index 2
[Producer #2] Produced item: 2 at index 5
[Consumer #2] Consumed item: 44 at index 8 | Latency: 157.117844 micro_s
[Consumer #2] Consumed URGENT item: 4 at index 2 | Latency: 93.936920 micro_s
[Consumer #2] Consumed item: 0 at index 9 | Latency: 162.124634 micro_s
[Consumer #2] Consumed item: 8 at index 0 | Latency: 164.031982 micro_s
[Consumer #2] Consumed item: 98 at index 1 | Latency: 164.031982 micro_s
[Consumer #2] Consumed item: 14 at index 2 | Latency: 142.812729 micro_s
[Consumer #2] Consumed item: 19 at index 3 | Latency: 143.051147 micro_s
[Producer #1] Produced item: 61 at index 6
[Producer #1] Produced URGENT item: 70 at index 3
[Producer #1] Produced URGENT item: 47 at index 4
[Producer #1] Produced item: 0 at index 7
[Producer #1] Produced item: 24 at index 8
[Producer #1] Produced item: 6 at index 9
[Producer #1] Produced item: 91 at index 0
[Producer #1] Produced URGENT item: 87 at index 5
[Producer #1] Produced item: 93 at index 1
[Producer #3] Produced item: 8 at index 2
[Consumer #2] Consumed item: 24 at index 4 | Latency: 167.846680 micro_s
[Producer #1] Produced URGENT item: 50 at index 6
[Consumer #2] Consumed URGENT item: 70 at index 3 | Latency: 466.108322 micro_s
[Consumer #2] Consumed URGENT item: 47 at index 4 | Latency: 478.982925 micro_s
[Consumer #1] Consumed item: 2 at index 5 | Latency: 579.118729 micro_s
[Consumer #3] Consumed item: 61 at index 6 | Latency: 513.076782 micro_s
[Consumer #2] Consumed URGENT item: 87 at index 5 | Latency: 482.082367 micro_s
[Consumer #3] Consumed item: 0 at index 7 | Latency: 525.951385 micro_s
[Consumer #2] Consumed item: 24 at index 8 | Latency: 548.124313 micro_s
[Consumer #1] Consumed URGENT item: 50 at index 6 | Latency: 537.157059 micro_s
[Consumer #2] Consumed item: 6 at index 9 | Latency: 571.966171 micro_s
[Consumer #2] Consumed item: 91 at index 0 | Latency: 590.085983 micro_s
[Producer #2] Produced item: 21 at index 3
[Consumer #3] Consumed item: 93 at index 1 | Latency: 593.185425 micro_s
[Producer #2] Produced URGENT item: 79 at index 7
[Producer #2] Produced item: 46 at index 4
[Consumer #3] Consumed URGENT item: 79 at index 7 | Latency: 3.099442 micro_s
[Producer #2] Produced item: 55 at index 5
[Producer #2] Produced item: 14 at index 6
[Consumer #1] Consumed item: 8 at index 2 | Latency: 1044.988632 micro_s
[Consumer #2] Consumed item: 21 at index 3 | Latency: 467.061996 micro_s
[Producer #2] Produced URGENT item: 34 at index 8
[Consumer #2] Consumed item: 46 at index 4 | Latency: 463.962555 micro_s
[Consumer #2] Consumed URGENT item: 34 at index 8 | Latency: 24.080276 micro_s
[Producer #1] Produced item: 60 at index 7
[Producer #1] Finished and produced 20 items.
[Consumer #1] Consumed item: 55 at index 5 | Latency: 60.081482 micro_s
[Consumer #2] Consumed item: 14 at index 6 | Latency: 47.922134 micro_s
[Consumer #3] Consumed item: 60 at index 7 | Latency: 55.074692 micro_s
[Producer #2] Produced item: 86 at index 8
[Producer #2] Produced URGENT item: 44 at index 9
[Producer #2] Produced URGENT item: 19 at index 0
[Producer #3] Produced item: 91 at index 9
[Producer #3] Produced URGENT item: 28 at index 1
[Consumer #1] Consumed item: 86 at index 8 | Latency: 15.020370 micro_s
[Consumer #1] Consumed URGENT item: 44 at index 9 | Latency: 464.916229 micro_s
[Consumer #1] Consumed URGENT item: 19 at index 0 | Latency: 463.962555 micro_s
[Consumer #1] Consumed URGENT item: 28 at index 1 | Latency: 459.909439 micro_s
[Producer #2] Produced item: 62 at index 0
[Producer #2] Produced item: 68 at index 1
[Producer #2] Produced item: 14 at index 2
[Producer #2] Produced item: 94 at index 3
[Producer #2] Finished and produced 20 items.
[Consumer #3] Consumed item: 91 at index 9 | Latency: 507.116318 micro_s
[Producer #3] Produced item: 99 at index 4
[Producer #3] Produced item: 44 at index 5
[Consumer #2] Consumed item: 62 at index 0 | Latency: 53.882599 micro_s
[Consumer #3] Consumed item: 68 at index 1 | Latency: 62.942505 micro_s
[Consumer #3] Consumed item: 14 at index 2 | Latency: 66.995621 micro_s
[Consumer #3] Consumed item: 94 at index 3 | Latency: 69.141388 micro_s
[Producer #3] Produced item: 30 at index 6
[Producer #3] Produced item: 30 at index 7
[Producer #3] Produced item: 55 at index 8
[Consumer #1] Consumed item: 99 at index 4 | Latency: 451.087952 micro_s
[Consumer #1] Consumed item: 44 at index 5 | Latency: 464.916229 micro_s
[Consumer #1] Consumed item: 30 at index 6 | Latency: 432.014465 micro_s
[Consumer #2] Consumed item: 30 at index 7 | Latency: 41.007996 micro_s
[Producer #3] Produced item: 62 at index 9
[Producer #3] Produced item: 55 at index 0
[Producer #3] Produced item: 9 at index 1
[Consumer #3] Consumed item: 55 at index 8 | Latency: 46.968460 micro_s
[Consumer #2] Consumed item: 62 at index 9 | Latency: 9.059906 micro_s
[Producer #3] Produced item: 87 at index 2
[Producer #3] Produced URGENT item: 32 at index 2
[Producer #3] Produced item: 74 at index 3
[Consumer #3] Consumed item: 55 at index 0 | Latency: 19.073486 micro_s
[Consumer #1] Consumed item: 9 at index 1 | Latency: 20.027161 micro_s
[Consumer #3] Consumed URGENT item: 32 at index 2 | Latency: 7.867813 micro_s
[Producer #3] Produced item: 27 at index 4
[Producer #3] Produced item: 31 at index 5
[Consumer #3] Consumed item: 87 at index 2 | Latency: 514.030457 micro_s
[Consumer #2] Consumed item: 74 at index 3 | Latency: 512.123108 micro_s
[Producer #3] Produced URGENT item: 61 at index 3
[Producer #3] Finished and produced 20 items.
[Consumer #1] Consumed item: 27 at index 4 | Latency: 502.109528 micro_s
[Consumer #1] Consumed URGENT item: 61 at index 3 | Latency: 25.987625 micro_s
[Consumer #3] Consumed item: 31 at index 5 | Latency: 40.054321 micro_s
[Consumer #2] Consumed POISON PILL at index 6
[Consumer #2] Finished consuming.
[Consumer #1] Consumed POISON PILL at index 7
[Consumer #1] Finished consuming.
[Consumer #3] Consumed POISON PILL at index 8
[Consumer #3] Finished consuming.
Total runtime: 3242.969513 microseconds
Average item latency: 251.801809 microseconds
Program ended with exit code: 0
```

**`./main 5 5 20`** - 5 producers, 5 consumers, buffer size 20. Total items: 100.

```
[Producer #1] Produced item: 23 at index 0
[Producer #2] Produced item: 3 at index 1
[Producer #2] Produced item: 93 at index 2
[Producer #3] Produced item: 69 at index 3
[Producer #1] Produced item: 5 at index 4
[Producer #5] Produced item: 60 at index 5
[Producer #5] Produced item: 3 at index 6
[Consumer #5] Consumed item: 23 at index 0 | Latency: 65.088272 micro_s
[Producer #5] Produced item: 95 at index 7
[Consumer #2] Consumed item: 3 at index 1 | Latency: 59.843063 micro_s
[Producer #5] Produced URGENT item: 66 at index 0
[Consumer #2] Consumed item: 93 at index 2 | Latency: 62.942505 micro_s
[Consumer #2] Consumed URGENT item: 66 at index 0 | Latency: 15.020370 micro_s
[Consumer #2] Consumed item: 69 at index 3 | Latency: 66.995621 micro_s
[Producer #4] Produced item: 5 at index 8
[Producer #4] Produced item: 61 at index 9
[Producer #4] Produced URGENT item: 60 at index 1
[Producer #4] Produced item: 67 at index 10
[Consumer #2] Consumed item: 5 at index 4 | Latency: 79.870224 micro_s
[Consumer #2] Consumed URGENT item: 60 at index 1 | Latency: 29.087067 micro_s
[Consumer #5] Consumed item: 60 at index 5 | Latency: 97.990036 micro_s
[Consumer #5] Consumed item: 3 at index 6 | Latency: 77.962875 micro_s
[Consumer #1] Consumed item: 95 at index 7 | Latency: 76.055527 micro_s
[Producer #5] Produced item: 37 at index 11
[Producer #5] Produced item: 60 at index 12
[Consumer #5] Consumed item: 5 at index 8 | Latency: 114.917755 micro_s
[Producer #3] Produced item: 64 at index 13
[Consumer #1] Consumed item: 61 at index 9 | Latency: 119.924545 micro_s
[Producer #3] Produced URGENT item: 74 at index 2
[Producer #1] Produced item: 70 at index 14
[Producer #1] Produced URGENT item: 74 at index 3
[Consumer #2] Consumed item: 67 at index 10 | Latency: 147.104263 micro_s
[Consumer #2] Consumed URGENT item: 74 at index 2 | Latency: 38.146973 micro_s
[Producer #2] Produced item: 58 at index 15
[Consumer #1] Consumed item: 37 at index 11 | Latency: 61.988831 micro_s
[Producer #2] Produced item: 91 at index 16
[Consumer #1] Consumed item: 60 at index 12 | Latency: 61.988831 micro_s
[Consumer #2] Consumed URGENT item: 74 at index 3 | Latency: 12.874603 micro_s
[Consumer #2] Consumed item: 64 at index 13 | Latency: 62.942505 micro_s
[Producer #4] Produced item: 3 at index 17
[Producer #4] Produced item: 93 at index 18
[Producer #4] Produced item: 52 at index 19
[Producer #4] Produced URGENT item: 84 at index 4
[Producer #3] Produced item: 40 at index 0
[Producer #1] Produced item: 39 at index 1
[Consumer #1] Consumed item: 70 at index 14 | Latency: 381.946564 micro_s
[Consumer #1] Consumed URGENT item: 84 at index 4 | Latency: 34.093857 micro_s
[Consumer #3] Consumed item: 58 at index 15 | Latency: 390.052795 micro_s
[Consumer #3] Consumed item: 91 at index 16 | Latency: 394.105911 micro_s
[Consumer #3] Consumed item: 3 at index 17 | Latency: 385.999680 micro_s
[Producer #4] Produced item: 22 at index 2
[Consumer #4] Consumed item: 93 at index 18 | Latency: 87.976456 micro_s
[Producer #4] Produced item: 46 at index 3
[Producer #4] Produced URGENT item: 19 at index 5
[Producer #4] Produced item: 58 at index 4
[Producer #4] Produced URGENT item: 24 at index 6
[Producer #2] Produced item: 57 at index 5
[Consumer #5] Consumed item: 52 at index 19 | Latency: 118.970871 micro_s
[Consumer #5] Consumed URGENT item: 19 at index 5 | Latency: 457.048416 micro_s
[Consumer #5] Consumed URGENT item: 24 at index 6 | Latency: 454.902649 micro_s
[Consumer #5] Consumed item: 40 at index 0 | Latency: 566.005707 micro_s
[Consumer #1] Consumed item: 39 at index 1 | Latency: 565.052032 micro_s
[Producer #3] Produced item: 69 at index 6
[Consumer #3] Consumed item: 22 at index 2 | Latency: 566.959381 micro_s
[Consumer #1] Consumed item: 46 at index 3 | Latency: 549.077988 micro_s
[Consumer #2] Consumed item: 58 at index 4 | Latency: 531.196594 micro_s
[Consumer #4] Consumed item: 57 at index 5 | Latency: 535.011292 micro_s
[Producer #2] Produced item: 15 at index 7
[Producer #2] Produced URGENT item: 69 at index 7
[Producer #2] Produced item: 38 at index 8
[Producer #2] Produced item: 87 at index 9
[Producer #2] Produced item: 1 at index 10
[Consumer #3] Consumed item: 69 at index 6 | Latency: 90.122223 micro_s
[Consumer #1] Consumed item: 15 at index 7 | Latency: 23.126602 micro_s
[Consumer #3] Consumed URGENT item: 69 at index 7 | Latency: 20.980835 micro_s
[Producer #5] Produced item: 60 at index 11
[Producer #5] Produced item: 94 at index 12
[Consumer #1] Consumed item: 38 at index 8 | Latency: 471.115112 micro_s
[Producer #5] Produced URGENT item: 93 at index 8
[Producer #5] Produced item: 69 at index 13
[Consumer #5] Consumed item: 87 at index 9 | Latency: 480.890274 micro_s
[Consumer #4] Consumed item: 1 at index 10 | Latency: 499.010086 micro_s
[Consumer #4] Consumed URGENT item: 93 at index 8 | Latency: 38.146973 micro_s
[Producer #3] Produced item: 68 at index 14
[Producer #4] Produced item: 61 at index 15
[Consumer #5] Consumed item: 60 at index 11 | Latency: 59.127808 micro_s
[Producer #2] Produced item: 0 at index 16
[Producer #4] Produced URGENT item: 35 at index 9
[Producer #4] Produced item: 39 at index 17
[Producer #5] Produced item: 5 at index 18
[Producer #1] Produced item: 64 at index 19
[Consumer #1] Consumed item: 94 at index 12 | Latency: 96.082687 micro_s
[Consumer #1] Consumed URGENT item: 35 at index 9 | Latency: 401.020050 micro_s
[Consumer #1] Consumed item: 69 at index 13 | Latency: 447.988510 micro_s
[Producer #3] Produced item: 2 at index 0
[Producer #3] Produced URGENT item: 46 at index 10
[Consumer #2] Consumed item: 68 at index 14 | Latency: 425.815582 micro_s
[Consumer #2] Consumed URGENT item: 46 at index 10 | Latency: 9.059906 micro_s
[Consumer #2] Consumed item: 61 at index 15 | Latency: 429.868698 micro_s
[Consumer #2] Consumed item: 0 at index 16 | Latency: 405.073166 micro_s
[Producer #2] Produced item: 81 at index 1
[Producer #2] Produced item: 0 at index 2
[Producer #4] Produced item: 5 at index 3
[Producer #4] Produced item: 18 at index 4
[Producer #4] Produced item: 86 at index 5
[Producer #4] Produced item: 32 at index 6
[Producer #4] Finished and produced 20 items.
[Consumer #4] Consumed item: 39 at index 17 | Latency: 440.120697 micro_s
[Consumer #4] Consumed item: 5 at index 18 | Latency: 458.002090 micro_s
[Producer #5] Produced item: 92 at index 7
[Producer #5] Produced URGENT item: 32 at index 11
[Producer #5] Produced item: 86 at index 8
[Producer #5] Produced item: 52 at index 9
[Consumer #2] Consumed item: 64 at index 19 | Latency: 920.057297 micro_s
[Producer #5] Produced URGENT item: 71 at index 12
[Consumer #3] Consumed item: 2 at index 0 | Latency: 557.899475 micro_s
[Consumer #2] Consumed URGENT item: 32 at index 11 | Latency: 21.219254 micro_s
[Consumer #2] Consumed item: 81 at index 1 | Latency: 549.077988 micro_s
[Consumer #3] Consumed URGENT item: 71 at index 12 | Latency: 22.888184 micro_s
[Consumer #2] Consumed item: 0 at index 2 | Latency: 547.170639 micro_s
[Consumer #2] Consumed item: 5 at index 3 | Latency: 568.866730 micro_s
[Consumer #2] Consumed item: 18 at index 4 | Latency: 550.985336 micro_s
[Consumer #2] Consumed item: 86 at index 5 | Latency: 549.793243 micro_s
[Producer #2] Produced item: 14 at index 10
[Consumer #5] Consumed item: 32 at index 6 | Latency: 555.992126 micro_s
[Producer #2] Produced item: 1 at index 11
[Producer #2] Produced item: 44 at index 12
[Producer #2] Produced item: 72 at index 13
[Consumer #3] Consumed item: 92 at index 7 | Latency: 1013.040543 micro_s
[Consumer #1] Consumed item: 86 at index 8 | Latency: 566.959381 micro_s
[Consumer #1] Consumed item: 52 at index 9 | Latency: 581.979752 micro_s
[Consumer #2] Consumed item: 14 at index 10 | Latency: 526.905060 micro_s
[Producer #2] Produced URGENT item: 56 at index 13
[Producer #5] Produced item: 27 at index 14
[Producer #5] Produced item: 90 at index 15
[Consumer #1] Consumed item: 1 at index 11 | Latency: 535.011292 micro_s
[Consumer #4] Consumed item: 44 at index 12 | Latency: 56.028366 micro_s
[Consumer #1] Consumed URGENT item: 56 at index 13 | Latency: 51.021576 micro_s
[Consumer #3] Consumed item: 72 at index 13 | Latency: 66.041946 micro_s
[Producer #3] Produced item: 10 at index 16
[Producer #3] Produced item: 41 at index 17
[Producer #3] Produced item: 43 at index 18
[Consumer #1] Consumed item: 27 at index 14 | Latency: 57.935715 micro_s
[Producer #3] Produced URGENT item: 91 at index 14
[Producer #3] Produced item: 22 at index 19
[Consumer #2] Consumed item: 90 at index 15 | Latency: 487.089157 micro_s
[Producer #1] Produced item: 11 at index 0
[Consumer #2] Consumed URGENT item: 91 at index 14 | Latency: 442.028046 micro_s
[Producer #1] Produced item: 5 at index 1
[Producer #1] Produced item: 69 at index 2
[Producer #1] Produced item: 39 at index 3
[Consumer #5] Consumed item: 10 at index 16 | Latency: 472.068787 micro_s
[Producer #5] Produced item: 38 at index 4
[Producer #3] Produced item: 4 at index 5
[Consumer #1] Consumed item: 41 at index 17 | Latency: 478.982925 micro_s
[Producer #2] Produced item: 88 at index 6
[Consumer #4] Consumed item: 43 at index 18 | Latency: 478.029251 micro_s
[Producer #2] Produced item: 28 at index 7
[Consumer #2] Consumed item: 22 at index 19 | Latency: 44.822693 micro_s
[Producer #2] Finished and produced 20 items.
[Consumer #2] Consumed item: 11 at index 0 | Latency: 47.922134 micro_s
[Consumer #2] Consumed item: 5 at index 1 | Latency: 466.823578 micro_s
[Producer #5] Produced item: 10 at index 8
[Producer #5] Finished and produced 20 items.
[Consumer #1] Consumed item: 69 at index 2 | Latency: 468.969345 micro_s
[Consumer #1] Consumed item: 39 at index 3 | Latency: 471.115112 micro_s
[Consumer #1] Consumed item: 38 at index 4 | Latency: 471.115112 micro_s
[Consumer #3] Consumed item: 4 at index 5 | Latency: 473.976135 micro_s
[Consumer #5] Consumed item: 88 at index 6 | Latency: 474.929810 micro_s
[Consumer #4] Consumed item: 28 at index 7 | Latency: 473.976135 micro_s
[Consumer #2] Consumed item: 10 at index 8 | Latency: 52.928925 micro_s
[Producer #1] Produced item: 71 at index 9
[Producer #1] Produced item: 41 at index 10
[Producer #1] Produced item: 20 at index 11
[Producer #1] Produced item: 88 at index 12
[Consumer #1] Consumed item: 71 at index 9 | Latency: 13.828278 micro_s
[Consumer #3] Consumed item: 41 at index 10 | Latency: 16.212463 micro_s
[Producer #3] Produced item: 55 at index 13
[Producer #3] Produced item: 75 at index 14
[Producer #3] Produced item: 66 at index 15
[Consumer #4] Consumed item: 20 at index 11 | Latency: 437.021255 micro_s
[Consumer #1] Consumed item: 88 at index 12 | Latency: 440.835953 micro_s
[Consumer #5] Consumed item: 55 at index 13 | Latency: 413.179398 micro_s
[Producer #3] Produced item: 15 at index 16
[Consumer #2] Consumed item: 75 at index 14 | Latency: 25.987625 micro_s
[Producer #1] Produced item: 22 at index 17
[Producer #1] Produced item: 63 at index 18
[Producer #1] Produced item: 4 at index 19
[Consumer #3] Consumed item: 66 at index 15 | Latency: 49.829483 micro_s
[Consumer #1] Consumed item: 15 at index 16 | Latency: 41.961670 micro_s
[Producer #1] Produced URGENT item: 55 at index 15
[Producer #1] Produced URGENT item: 4 at index 16
[Consumer #5] Consumed item: 22 at index 17 | Latency: 43.869019 micro_s
[Consumer #5] Consumed URGENT item: 55 at index 15 | Latency: 45.061111 micro_s
[Consumer #2] Consumed item: 63 at index 18 | Latency: 51.021576 micro_s
[Consumer #5] Consumed URGENT item: 4 at index 16 | Latency: 7.867813 micro_s
[Producer #3] Produced item: 1 at index 0
[Producer #3] Produced item: 45 at index 1
[Producer #3] Finished and produced 20 items.
[Consumer #4] Consumed item: 4 at index 19 | Latency: 460.863113 micro_s
[Consumer #3] Consumed item: 1 at index 0 | Latency: 17.881393 micro_s
[Producer #1] Produced item: 77 at index 2
[Producer #1] Finished and produced 20 items.
[Consumer #1] Consumed item: 45 at index 1 | Latency: 34.093857 micro_s
[Consumer #2] Consumed item: 77 at index 2 | Latency: 17.166138 micro_s
[Consumer #1] Consumed POISON PILL at index 3
[Consumer #1] Finished consuming.
[Consumer #4] Consumed POISON PILL at index 4
[Consumer #2] Consumed POISON PILL at index 5
[Consumer #2] Finished consuming.
[Consumer #4] Finished consuming.
[Consumer #3] Consumed POISON PILL at index 6
[Consumer #3] Finished consuming.
[Consumer #5] Consumed POISON PILL at index 7
[Consumer #5] Finished consuming.
Total runtime: 5534.172058 microseconds
Average item latency: 282.850266 microseconds
Program ended with exit code: 0
```

---

### Edge Cases (Exit with error message)

```
$ ./main 0 5 10
All input values must be positive integers, buffer size must be > 1.

$ ./main 5 0 10
All input values must be positive integers, buffer size must be > 1.

$ ./main 5 5 1
All input values must be positive integers, buffer size must be > 1.

$ ./main 5 5
Usage: (producer_count) (consumer_count) (size_buffer)
```

---

### Stress Tests

**`./main 20 20 2`** - 20 producers, 20 consumers, small buffer of 2. Total items: 400.

```
...
Total runtime: 25119.066238 microseconds
Average item latency: 83.184838 microseconds
```

**`./main 50 50 5`** - 50 producers, 50 consumers, buffer size 5. Total items: 1000.

```
...
Total runtime: 66138.029099 microseconds
Average item latency: 182.600975 microseconds
```

---

## Test Environment

- **OS**: MacOS Tahoe 26.4.1 (25E253)
- **CPU**: Apple M1 (8 cores, no hyperthreading)
---

## Design Notes

- Consumers prioritize urgent items first using `sem_trywait` on the priority semaphore before falling through to the normal buffer
- Separate mutexes for normal buffer and priority buffer
- Latency is calculated as the time difference between enqueue and dequeue per item
