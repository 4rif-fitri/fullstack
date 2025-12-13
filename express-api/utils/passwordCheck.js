// const bcrypt = require("bcrypt");
// const UsersModel = require("../models/Users");
// //2.40
// const passwordCheck = async (nip, password) => {
//   const userData = await UsersModel.findOne({
//     where: {
//       nip: nip,
//     },
//   });
//     if (!userData) {
//       // Jika user tidak wujud
//       return { userData: null, compare: false };
//     }
//   password = await bcrypt.hash(password, 10);
//   const compare = await bcrypt.compare(password, userData.password);
//   let x = userData.password;
//   return { compare, password ,x};
//   if (compare) {
//     return { userData, compare };
//   }else{
//     userData = "null"
//     compare = false
//     return { userData, compare };
//   }
//   // const compare = false

//   if (userData != null) {
//     compare = await bcrypt.compare(password, userData.password);
//     if(compare === true){
//       return { userData };
//     }else{
//       return {compare};
//     }
//   } else {
//     return {compare};
//   }

// };
// module.exports = passwordCheck;

const bcrypt = require("bcrypt");
const UsersModel = require("../models/Users");

const passwordCheck = async (nip, password) => {
  const userData = await UsersModel.findOne({
    where: { nip },
  });

  // Jika user tidak wujud
  // if (!userData) {
  //   return { userData: null, compare: false };
  // }

  // Bandingkan password asal dengan hash dalam DB
  const compare = await bcrypt.compare(password, userData.password);

  if (compare == true) {
    return userData;
  }

  // return {
  //   userData: compare ? userData : null,
  //   compare,
  // };
};

module.exports = passwordCheck;
