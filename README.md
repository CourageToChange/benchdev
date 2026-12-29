# BenchDev

How fast is this device? BenchDev answers that from a web page. You press one button, wait about
25 seconds, and get one score for the processor and the graphics, with the working shown underneath.

![BenchDev's start page, with a choice of a 25-second or 73-second test](docs/screenshot.png)

I wanted something like fast.com, but for testing a device instead of an internet connection. Clean
to look at, quick to run, and a benchmark I could actually trust. The last part turned out to be most
of the work.

## Try it

There is nothing to build, but it does need a small web server, because browsers will not run its
modules from a `file://` address.

```bash
git clone https://github.com/CourageToChange/benchdev.git
cd benchdev
python -m http.server 8000
```

Then open <http://localhost:8000>. The [user guide](USER-GUIDE.md) explains the results.

## What it measures

A **Quick** run takes about 25 seconds and runs four tests:

- single-threaded JavaScript
- the same JavaScript on 1, 2, 4 and then 8 threads, keeping whichever got the most done
- a WebAssembly version of the integer part of the first test
- a graphics test that renders a scene as fast as the card allows

A **Full** run takes about 73 seconds. It does everything Quick does, then keeps the graphics card
busy for 40 seconds to see whether the device slows down. After that it rests for five seconds and
runs the first processor test again for three, to see whether it has got its speed back.

**What 100 means:** the speed of my desktop, a Ryzen 7 5800X3D with a Radeon RX 9070 XT. Its raw
measurements are in this repo.

On that desktop the browser reports 16 threads and the test stops at 8, so it never finds out what
the other 8 would add.

## What it won't tell you

**Temperature.** No browser exposes one, and I did not want to guess. It can see a drop in speed, so
it reports that in one plain sentence. A slowdown can have more than one cause, so it does not claim
to know which.

**"Faster than 80% of devices".** People who run benchmarks are not a fair sample of everyone's
devices, so a percentage like that would be made up however many results it had. It compares your
score with named devices instead. Right now that list has one entry, my desktop.

**What your device is.** A browser often cannot tell. Safari reports every Apple GPU as "Apple GPU",
so an old iPhone and a new one look the same, and macOS still says Intel in the user agent on an
M-series Mac.

<details>
<summary>More on names, slowdowns and browsers</summary>

BenchDev does not ask what your device is. In the comparison table a name somebody typed sits in its
own column, apart from what the browser detected. Right now the only typed name in there is my
desktop's.

The slowdown sentence compares how much graphics work got done in the last five seconds with the
first five, and says whether the processor got its speed back after a rest.

Browsers run JavaScript and WebGL on different engines, so the same device will not score the same in
all of them. That is why the browser and its version are shown next to the score.

</details>

## Privacy

The page loads its own files and a small list of reference results. That is all it fetches.

There is no account, no cookie, no analytics and no identifier. It does not save or upload your
result. If you want to keep one, there is a button to copy it as JSON.

## Tests

`npm test` runs the unit tests. They need Node 24 or newer.

## Licence

The code is MIT. The two fonts, Anybody and Martian Mono, are under the SIL Open Font License, which
is in `assets/fonts/OFL.txt`.

Built with AI assistance.
