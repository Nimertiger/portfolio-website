#include <iostream>
#include <vector>
#include <string>
using namespace std;
struct Section {
    int size;
    string* sectionNames;
};
class Library {
private:
    string* name;
    vector<int>* books;
    Section section;
public:
 // Define Default constructor
 Library() {
    name = new string("uknown");
    books = new vector<int>(0);
    section.size = 0; section.sectionNames = nullptr;
 }
 // Define Parameterized constructor
 Library(const string& libName, int numBooks, int sectionSize) {
    name = new string(libName);
    books = new vector<int>(numBooks);
    section.size = sectionSize;
    if(sectionSize > 0){

        section.sectionNames = new string[sectionSize];
    }
    for(int i = 0;i<sectionSize;i++){
        section.sectionNames[i]= ("section " + to_string(i)); 
    }
    for(int i = 0;i<numBooks;i++){
        (*books)[i] = i;
    }
 }
 // Display function
 void display() const {
    cout << "Library Name: " << *name << endl;
    cout << "Book IDs: ";
 for (int bookID : *books) {
    cout << bookID << " ";
 }
 cout << endl;
 cout << "Section Size: " << section.size << endl;
 if (section.sectionNames != nullptr) {
    cout << "Section Names: ";
 for (int i = 0; i < section.size; ++i) {
    cout << section.sectionNames[i] << " ";
 }
 cout << endl;
 }
 }
};
int main() {
 // Testing default constructor by creating lib1 and display
    Library Lib1("rusya", 345, 88);
    Lib1.display();
    Library Lib2;
    Lib2.display();

 // Testing parameterized constructor by creating lib2 and display
 return 0;
}