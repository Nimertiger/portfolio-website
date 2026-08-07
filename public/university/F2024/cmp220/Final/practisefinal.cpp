#include <iostream>
#include <bits/stdc++.h>



using namespace std;


class Employee{
    protected:
        string* name ;
        vector<int> ID;
        double salary;
    public:
        Employee(string* n, vector<int> id, double s) : ID{id}, salary{s}  
        {   
            name = new string[3];
            for(int i = 0;i<3;i++){
                name[i] = n[i];
            }
        }

        virtual double calculateSalary(){
            return (salary +200);
        }

        virtual void display()const{
            cout << "employee name: ";
            for(int i = 0;i<3;i++){
                cout << name[i] << " ";

            }
            cout << "Employee ID: ";
            cout << endl;
            for(int i = 0;i<ID.size();i++){
                cout << ID[i];
            }
            cout << endl;
        }
        //big3

        ~Employee()
        {
            delete[] name;
            name = nullptr;
        }

        // copy function
        void copy(const Employee &e)
        {
            ID = e.ID;
            salary = e.salary;
            name = new string[3];
            for (int i = 0; i < 3; i++)
            {
                name[i] = e.name[i];
            }
        }
        // copy constructor
        Employee(const Employee &e)
        {   
            copy(e);
        }
        // assignment operator
        Employee &operator=(const Employee &e)
        {
            if (this != &e)
            {
                delete[] name;
                copy(e);
            }

            return *this;
        }
};


class Permanent : public Employee{
private:
    double* benefits = new double;
    

public:

    Permanent(double ben, string* ptr_name, vector<int> id, double s):Employee(ptr_name, id, s){
        *benefits = ben;
    }
    double calculateSalary(){
        return (salary + *benefits);
    }
    void displayPerm()const{
        Employee::display();
        cout << "benefits: ";
        cout << *benefits << endl;
    }
    string& operator[](int x){
        return name[x];
    }

 //big 3

    ~Permanent()
    {
        delete benefits;
        benefits = nullptr;
    }

    // copy function
    void copy(const Permanent &e)  
    {
        benefits = new double;
        *benefits = *e.benefits;//mistake
       
    }
    // copy constructor
    Permanent(const Permanent &e) : Employee(e)//mistake
    {
        copy(e);
    }
    // assignment operator
    Permanent &operator=(const Permanent &e) 
    {
        if (this != &e)
        {   
            delete benefits;
            Employee::operator=(e);
            copy(e);
        }

        return *this;
    }

};
class Temporary : public Employee{

protected:
    int* contractLength;

public:
    Temporary(int ptr, string* ptr_name, vector<int> id, double s) : Employee(ptr_name, id, s) 
    {
        contractLength = new int;
        *contractLength = ptr;
    }
     double calculateSalary()
    {
        return (salary + 3*(*contractLength));
    }
    void displayTemp() const 
    {
        Employee::display();
        cout << "Contract Length: " << *contractLength;
    }


    //big 3
    ~Temporary()
    {
        delete contractLength;
        contractLength = nullptr;
    }

    // copy function
    void copy(const Temporary &e)  
    {
        contractLength = new int;
        *contractLength = *e.contractLength;
       
    }
    // copy constructor
    Temporary(const Temporary &e) : Employee(e)
    {   
        copy(e);
    }
    // assignment operator
    Temporary &operator=(const Temporary &e)
    {
        if (this != &e)
        {
            delete contractLength;
            Employee::operator=(e);
            copy(e);
        }

        return *this;
    }
};


int main(){
    string names[] = {"mokanda", "hamza", "ibrahim"};
    vector<int> v = {2,0,1};
    string namess[] = {"yousef", "Hamza", "elsayed"}; vector<int> vv = {3,0,2};
    Permanent p1(200.5, names, v, 3000.0);
    cout << "-----------p1-------------------" << endl;
    p1.displayPerm();
    cout << p1[1];
    ////////////////
    cout << endl<<  "======================t1---------------------------" << endl;
    Temporary t1(13, namess, vv, 2500.5); 
    t1.displayTemp();
    ///////////////
    cout<< endl <<  "=----------------p2---------------------" << endl;
    Permanent p2(p1);
    p2.displayPerm();
    cout << endl <<  "--------------------t2-----------------------" <<endl;
    Temporary t2(t1);
    t2.displayTemp();
    cout << endl <<  "_-----------------pointer p2 display method--------------" << endl;
    Employee* ePtr = new Permanent(p2);
    ePtr->display();
    delete ePtr;
    

    return 0;
}