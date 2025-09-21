// const linkedIn = require('linkedin-jobs-api');
// const fs = require("fs");
// // const queryOptions = {
// //   keyword: 'software engineer',
// //   location: 'India',
// //   dateSincePosted: 'past Week',
// //   jobType: 'full time',
// //   remoteFilter: 'remote',
// //   salary: '100000',
// //   experienceLevel: 'entry level',
// //   limit: '1000',
// //   page: "0",
// //   has_verification: false,
// //   under_10_applicants: false,
// // };
// async function search(queryOptions){

//   try {
//     const response = await linkedIn.query(queryOptions);
//     console.log(response); // An array of Job objects
//     const jsonData= JSON.stringify(response, null, 2);
//     fs.writeFile("jobs.json", jsonData, (err) => {
//       if (err) throw err;
//       console.log("Data written to file");
//     });
//     return response;
//   } catch (error) {
//     console.error("Error fetching jobs:", error);
//   }
// }


// export default search;
import linkedIn from "linkedin-jobs-api";
import fs from "fs";

async function search(queryOptions) {
  try {
    const response = await linkedIn.query(queryOptions);
    console.log("✅ Jobs fetched:", response.length);

    const jsonData = JSON.stringify(response, null, 2);
    fs.writeFileSync("jobs.json", jsonData);
    console.log("📂 Data written to jobs.json");

    return response;
  } catch (error) {
    console.error("❌ Error fetching jobs:", error);
    throw error;
  }
}

export default search;

