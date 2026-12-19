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
    }
}

export const listItem = new List("list");
