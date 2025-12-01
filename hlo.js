function walkdog() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const dogwalk = true;
      if (dogwalk) {
        resolve("Dog walk successful ");
      } else {
        reject("Dog refused to walk ");
      }
    }, 1500);
  });
}

async function doBro() {
  try {
    const result = await walkdog();
    console.log(result);
  } catch (error) {
    console.log("Initial attempt failed:", error);

    try {
      const retryResult = await walkdog();
      console.log("Retry succeeded:", retryResult);
    } catch (retryError) {
      console.log("Retry also failed:", retryError);
      return; 
    }

    console.log("All chores are done ");
  }
}

doBro();

