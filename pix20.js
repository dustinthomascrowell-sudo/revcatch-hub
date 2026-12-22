/* Variant aliases -----------------------------------------------------
   The originals were keyed without a letter suffix. imgFor() only
   round-robins when it finds base_a, base_b, ... so alias each original
   into the _a slot; the newly generated angles fill _b / _c. */
window.imgData=window.imgData||{};
if(imgData["v8gm"]&&!imgData["v8gm_a"]) imgData["v8gm_a"]=imgData["v8gm"];
if(imgData["v6na"]&&!imgData["v6na_a"]) imgData["v6na_a"]=imgData["v6na"];
if(imgData["rwd"] &&!imgData["rwd_a"])  imgData["rwd_a"] =imgData["rwd"];
