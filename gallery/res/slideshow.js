var count = 0;
var randomFilter = false;
var noneFilter = false;
var imageObject = null;
var imagesArray = null;
var isLoop = false;
var filterNames = new Array ("(None)", "(Random)", "Barn", "Blinds", "Checkers", "Fade", "Gradient", "Inset", "Iris", 
"Pixelate", "Radial", "Bars", "Dissolve", "Slide", "Cube", "Strips", "Wheel", "Zigzag");
var filterStrings = new Array ("Barn(motion=out,orientation=vertical)", "Blinds(Bands=10,direction=up)", 
"Checkerboard(Direction=right,SquaresX=2,SquaresY=2)", "Fade(Overlap=1.00)", 
"GradientWipe(GradientSize=0.25,wipestyle=0,motion=forward)", "Inset()", "Iris(irisstyle=CIRCLE,motion=out)", 
"Pixelate(MaxSquare=50)", "RadialWipe(wipestyle=CLOCK)", "RandomBars()", "RandomDissolve(duration=0.5)", 
"Slide(slidestyle=HIDE,Bands=1)", "Spiral(GridSizeX=16,GridSizeY=16)", "Stretch(stretchstyle=PUSH)", 
"Strips(motion=leftdown)", "Wheel(spokes=4)", "Zigzag(GridSizeX=16,GridSizeY=16)");

function initTransitions(obj, imgs, flt, makeLoop) {
  imageObject = obj;
  imagesArray = imgs;
  isLoop = makeLoop;
  var fltNum = 0;
  for (i = 0; i < filterNames.length; i++)
    if (filterNames[i] == flt) {
      fltNum = i;
      break;
    }
  if (fltNum == 0) noneFilter = true;
  else if (fltNum == 1) randomFilter = true;
  else imageObject.style.filter = "progid:DXImageTransform.Microsoft." + filterStrings[i - 2];
}
function transition() {
  count++;
  transitionEx(count);
}
function transitionEx(pos) {
  count = pos;
  if (!isLoop && (count >= imagesArray.length)) {
    count = imagesArray.length - 1;
    return;
  }
  if (randomFilter) imageObject.style.filter = "progid:DXImageTransform.Microsoft." + filterStrings[Math.floor(Math.random() * filterStrings.length)];
  if (!noneFilter) imageObject.filters[0].apply();
  imageObject.src = imagesArray[count % imagesArray.length];
  if (!noneFilter) imageObject.filters[0].play();
}