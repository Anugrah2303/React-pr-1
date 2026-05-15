
const Card = ({ name, image, email, age, gender, position, contact, }) => {
    return (
        <div className="bg-white  shadow-lg rounded-2xl p-5 w-80 hover:shadow-2xl transition">

            <div className="flex flex-col items-center">
                <img
                    src={image}
                    alt={name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-indigo-400"
                />

                <h2 className="text-xl font-bold mt-3">{name}</h2>
                <p className="text-gray-500">{position}</p>
            </div>

            <div className="mt-4 text-sm space-y-1 text-gray-700">
                <p><span className="font-semibold">Email:</span> {email}</p>
                <p><span className="font-semibold">Age:</span> {age}</p>
                <p><span className="font-semibold">Gender:</span> {gender}</p>
                <p><span className="font-semibold">Contact:</span> {contact}</p>
            </div>
        </div>
    );
};

export default Card;