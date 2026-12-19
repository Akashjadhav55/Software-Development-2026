function reverse(x) {
  let rev = 0;
  console.log(rev);
  while (x != 0) {
    console.log(x, "x");
    digit = Math.floor(x % 10);
    rev = rev * 10 + digit;
    console.log(rev, "rev");
    x = Math.floor(x / 10);
    console.log(x, "x after div");
  }
}
reverse(123);
