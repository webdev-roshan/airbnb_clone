const ReservationSidebar = () => {

    return (
        <aside className="mt-6 p-6 col-span-2 rounded-xl border border-gray-300 shadow-xl">
            <h2 className="mb-5 text-2xl">$200 per night</h2>

            <div className="mb-6 p-3 border border-gray-400 rounded-xl">
                <label className="mb-2 block font-bold text-xs">Guests</label>

                <select className="w-full -ml-1 text-xm">
                    <option>1</option>
                    <option>1</option>
                    <option>1</option>
                    <option>1</option>
                </select>

            </div>

            <div
                className="w-full mb-6 py-3 text-center text-white bg-airbnb hover:bg-airbnb-dark rounded-xl duration-300 transition cursor-pointer"
            >
                Book
            </div>

            <div className="mb-4 flex justify-between align-center">
                <p>$200 * 2 nights</p>

                <p>$200 * nights</p>
            </div>

            <div className="mb-4 flex justify-between align-center">
                <p>RoshanBnb fee</p>

                <p>$400</p>
            </div>

            <hr />

            <div className="mt-4 flex justify-between align-center font-bold">
                <p>Total</p>

                <p>$600</p>
            </div>
        </aside>
    )
}

export default ReservationSidebar;