const {MongoClient, ObjectId} =require ("mongodb")
const url = "mongodb://localhost:27017"
const client = new MongoClient(url)
const dbname ="task-1"

    async function addUser(){
        try{
            await client.connect()
            console.log("connected to DB successfully")

            const db = client.db(dbname)
            const users = db.collection("users")
            const result = await users.insertOne({
                name : "aghiad",
                city :"damascus",
                age :28
            })
            console.log("Inserted document Id :", result.insertedId)

            // await addManyUser(users)

            // await findUser (users,"69b93167954209b9b2341ef2")


            // await updateUser (users, "69b931ed20b6fcaf6b74b9b8")

            // await countUser(users)

            // await updateManyUsers(users) 
            //   await  deleteUser(users,"69b931ed20b6fcaf6b74b9b7") 

            await deleteManyUsers(users)

        }
        catch(err){
            console.log(err)
        }
    }
    addUser()
    
    async function addManyUser (users){
        const result = await users.insertMany([{
            name :"ahmed",
            age: 23,
            city:"homs"
        },
    {
            name : "mona",
            age : 40,
            city: "halab"
        }])
        console.log("Inserted documents : ",result.insertedCount)
    }

    async function findUser (users , id){
        const user = await users.findOne({
            _id :new ObjectId(id)
        })
        if (user){
            console.log('found user : ' , user )
        }else{
            console.log ('user not found ')
        }
    }

    async function countUser(users) {
        const count = await users.countDocuments ({age:40})
    console.log ("users with the same age :", count)
    }

    async function updateUser (users, id){
        const result = await users.updateOne ({
            _id : new ObjectId(id)
        },
        {
            $set :{name :"gamila"},
            $inc :{age :50}
        }
    )
    console.log("Modified " , result.modifiedCount)
    }


    async function updateManyUsers(users) {
        const result = await users.updateMany(
            {},
            { $inc :{age:600}}
        )
        console.log ("Modified Docs : " , result .modifiedCount)
    }
    async function deleteUser(users,id) {
        const result = await users.deleteOne({
            _id : new ObjectId(id)
        })
        console.log ("deleted Docs :" , result.deletedCount)
    }

    async function deleteManyUsers(users) {
        const result = await users.deleteMany({
            name:"aghiad"
        })
        console.log("Deleted Docs : " , result.deletedCount)
    }