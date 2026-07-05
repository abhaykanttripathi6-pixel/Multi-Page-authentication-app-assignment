const EmployeeReducer = (state, action) => {
    switch (action.type) {
        case 'addEmp': {
            const { employeeName, role, department, status, joiningDate, salary } = action.payload;
            const newEmp = {
                id: Date.now(),
                employeeName,
                role,
                department,
                status,
                joiningDate,
                salary
            }

            return [...state, newEmp];
        }

        case 'removeEmp': {
            const empToRemoveID = action.payload;
            const updatedState = state.filter((empData) => empData.id !== empToRemoveID)
            return updatedState;
        }

        case 'updateEmp': {
            const { id, empUpdatedData } = action.payload;
            const { employeeName, role, department, status, joiningDate, salary } = empUpdatedData;
            
            const updatedState = state.map((empData) => empData.id === id ?
                {
                    ...empData,
                    employeeName,
                    role,
                    department,
                    status,
                    joiningDate,
                    salary
                }
                :
                empData
            )

            return updatedState;
        }

        default: return state;
    }
}

export default EmployeeReducer
