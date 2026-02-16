import { useEffect, useState } from "react";

const CartList = () => {
    const [cartList, setCartList] = useState([]);
    const [experts, setExperts] = useState([]);

    useEffect(() => {
        fetch("/experts.json")   
            .then(res => res.json())
            .then(data => setExperts(data));
    }, []);

    const handleAddToCart = (expert) => {
        const exists = cartList.find(e => e.id === expert.id);
        if (exists) return;
        setCartList([...cartList, expert]);
    };

    const totalCost = cartList.reduce((sum, e) => sum + e.salary, 0);

    return (
            <div className="p-6 max-w-7xl mx-auto">

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {experts.map(expert => (
                            <div
                                key={expert.id}
                                className="rounded-xl shadow-2xl p-5 text-center bg-gray-200"
                            >
                                <img
                                    src={expert.img}
                                    alt={expert.name}
                                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                                />

                                <h3 className="text-lg font-bold">{expert.name}</h3>
                                <p>Age: {expert.age}</p>
                                <p>{expert.designation}</p>
                                <p className="text-gray-500">{expert.address}</p>
                                <p className="font-semibold mt-2">
                                    Salary: ${expert.salary}
                                </p>

                                <button
                                    onClick={() => handleAddToCart(expert)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded mt-3"
                                >
                                    Add to List
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="md:col-span-3 bg-gray-200 p-6 rounded-lg shadow h-fit md:sticky md:top-6">

                        <h2 className="text-xl font-bold mb-3">
                            Team Summary
                        </h2>

                        <p className="text-lg">
                            Experts Added: {cartList.length}
                        </p>

                        <p className="text-lg font-semibold mb-4">
                            Total Cost: ${totalCost}
                        </p>

                        <div className="space-y-2 mb-4">
                            {cartList.map(item => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-3 p-2 bg-white rounded"
                                >
                                    <img
                                        className="w-10 h-10 rounded-full object-cover"
                                        src={item.img}
                                        alt={item.name}
                                    />
                                    <p className="font-semibold text-sm">
                                        {item.name}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {cartList.length > 0 && (
                            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                                Confirm List
                            </button>
                        )}
                    </div>

                </div>
            </div>

    );
};

export default CartList;
