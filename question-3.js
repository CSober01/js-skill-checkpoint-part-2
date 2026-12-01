// เริ่มเขียนโค้ดตรงนี้
async function getUsers(User) {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const data = await response.json();

    result = data.map((item) => item.name).filter((item) => item.length > 17);

    console.log(result);
  } catch (error) {
    console.log("Something went wrong:", error.message);
  }
}
getUsers();
//[ 'Mrs. Dennis Schulist', 'Nicholas Runolfsdottir V', 'Clementina DuBuque' ]
