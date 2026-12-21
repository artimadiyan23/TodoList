class List {
    #keyList;
    
    constructor (keyList){
        this.#keyList = keyList;
    }

    setData(list) {
        localStorage.setItem(this.#keyList, JSON.stringify(list));
    }
    getData() {
        return JSON.parse(localStorage.getItem(this.#keyList)) || [];
    }
    savingData(id, inputValue, checkbox) {
        let list = this.getData() || [];
        let listItemData = {
            id:id,
            text:inputValue,
            checkbox:checkbox
        };
        list.push(listItemData);
        this.setData(list);
        this.checkboxData(listItemData)
    }
    checkboxData(id, inputCheckBox) {
        let list = this.getData() || [];
        let listFind = list.map((theList)=>{
            return theList.id === id ? {...theList, checkbox:inputCheckBox} : theList;
        })
        this.setData(listFind);
    }
}

export const listItem = new List("list");
