import "./App.css";

function App() {
  // 01 - Generic Function
  function echo<T>(input: T): T {
    return input;
  }

  console.log(echo<string>("ABC"));
  console.log(echo<number>(4));

  // 02
  function getLength<T>(arr: T[]): number {
    return arr.length;
  }

  console.log("Length:", getLength<string>(["a", "b", "c"]));
  console.log("Length:", getLength<number>([3, 4, 5, 9]));

  // 03
  function returnFirst<T>(arr: T[]): T {
    return arr[0];
  }

  console.log("Return first:", returnFirst<number>([9, 5, 2]));
  console.log("Return first:", returnFirst<string>(["a", "b", "d"]));

  // 04
  function wrap<T>(input: T): T[] {
    return [input];
  }

  console.log("Wrap 7:", wrap<number>(7));
  console.log("Wrap Hello:", wrap<string>("Hello"));

  // 05
  function logAndReturn<T>(value: T): T {
    console.log("Logging:", value);
    return value;
  }

  console.log("Returning:", logAndReturn<number>(1));
  console.log("Returning:", logAndReturn<string>("Hi"));

  // 06
  function isEmpty<T>(arr: T[]): boolean {
    if (arr.length === 0) {
      return true;
    } else {
      return false;
    }
  }

  console.log('Is [1, "GIF"] empty:', isEmpty([1, ["3"]]));
  console.log("Is [] empty:", isEmpty([]));

  // 07
  function containsItem<T>(arr: T[], item: T): boolean {
    return arr.includes(item);
  }

  console.log("Does [1, 4, 6] contain 6:", containsItem<number>([1, 4, 6], 6));
  console.log(
    'Does ["Apple", "Banana", "Guava"] contain Kiwi:',
    containsItem<string>(["Apple", "Banana", "Guava"], "Kiwi"),
  );

  // 08
  function countOccurences<T>(arr: T[], value: T): number {
    return arr.reduce((acc, curr) => (curr === value ? acc + 1 : acc), 0);
  }

  console.log(
    "Count occurences of 7 in [3, 7, 7, 4, 7, 6, 7, 7]:",
    countOccurences<number>([3, 7, 7, 4, 7, 6, 7, 7], 7),
  );

  return (
    <>
      <section id="center"></section>
    </>
  );
}

export default App;
