var a = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero-inner1",
    scrub: true,
    start: "0% 95%",
    end: "30% 50%",
    // markers: true,
  },
});
a.to("#fanta", {
  top: "99%",
  left: "2%",
  // rotate:360,
  // duration:2,
},'o');
a.to("#orange-cut", {
  top: "140%",
  left: "25%",
  zIndex:1,
  // rotate:360,
  // duration:2,
},'o');
a.to("#orange", {
  top: "140%",
  right: "6%",
  // rotate:360,
  // duration:2,
},'o');

a.to("#leaf", {
  top: "90%",
  left:"86%",
  width:"20vh",
  rotate:"-360",
  
  // duration:2,
},'o');

a.to("#leaf2", {
  top: "90%",
  left:"10%",
  width:"20vh",
  rotate:"-360",
  zIndex:"999"
  // duration:2,
},'o');

// Second animation

var b = gsap.timeline({
  scrollTrigger:{
    trigger:".second",
    start:"5% 90%",
    end:"38% 50%",
    // markers:true,
    scrub:true,
  }
})
b.to("#fanta",{
  top:"200%",
  left:"28%",
  height:"75vh",
  width:"45vw"
},"fanta")

b.to("#orange-cut",{
  top:"181%",
  left:"42%",
  height:"42vh",
  width:"17vw"

},"fanta")

var c = gsap.timeline({
  scrollTrigger:{
    trigger:".third-one",
    start:"5% 90%",
    end:"38% 50%",
    // markers:true,
    scrub:true,
  }
})
c.to("#fanta",{
  top:"300%",
  left:"-5%",
  rotate:"105deg",
  height:"75vh",
  // width:"45vw"
})