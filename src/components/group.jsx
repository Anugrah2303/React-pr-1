import Card from "./card";

const Group = ({ people }) => {
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-center mb-8">People Directory</h1>

            <div className="flex flex-wrap gap-6 justify-center">
                {people.map((person) => (
                    <Card key={person.id} name={person.name} image={person.image} email={person.email} age={person.age} gender={person.gender} position={person.position} contact={person.contact}/>
                ))}
            </div>
        </div>
    );
};

export default Group;