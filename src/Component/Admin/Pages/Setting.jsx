import React, { useCallback, useState } from "react";
import { useMemo } from "react";

export default function Setting() {
  let [data, setData] = useState(1);

  // let result = useMemo(() => {
  //   return data * 2;
  // }, [data]);

  // console.log(result);

  let handleClick = useCallback(() => {
    console.log("I am handle click");
  });

  return (
    <div>
      <button onClick={handleClick}>Click</button>
    </div>
  );
}
