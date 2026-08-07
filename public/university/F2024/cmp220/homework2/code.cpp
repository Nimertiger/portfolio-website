#include <bits/stdc++.h>
using namespace std;
     
#define ll long long
#define ld long double
#define ar array
     
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/tree_policy.hpp>
using namespace __gnu_pbds;
     
template <typename T> using oset = tree<T, null_type, less<T>, rb_tree_tag, tree_order_statistics_node_update>;
     
#define vt vector
#define pb push_back
#define all(c) (c).begin(), (c).end()
#define sz(x) (int)(x).size()
     
#define F_OR(i, a, b, s) for (int i=(a); (s)>0?i<(b):i>(b); i+=(s))
#define F_OR1(e) F_OR(i, 0, e, 1)
#define F_OR2(i, e) F_OR(i, 0, e, 1)
#define F_OR3(i, b, e) F_OR(i, b, e, 1)
#define F_OR4(i, b, e, s) F_OR(i, b, e, s)
#define GET5(a, b, c, d, e, ...) e
#define F_ORC(...) GET5(__VA_ARGS__, F_OR4, F_OR3, F_OR2, F_OR1)
#define FOR(...) F_ORC(__VA_ARGS__)(__VA_ARGS__)
#define EACH(x, a) for (auto& x: a)
   

int size;

class Book{
	private:
		string* title;
		double price;
		int number_of_pages;
		string* arr;
	public:
		Book(){
			title = nullptr;
			number_of_pages = 0;
			arr = nullptr;
			price = 1;
		}
		~Book(){
			delete title;
			delete[] arr;
		}
		Book(string* t, double p, int nop,string* a, int s):price(p), number_of_pages(nop){
			size =s;
			title = new string(*t);
			arr = new string[size]; 
		
		
			for(int i=0;i<size;i++)arr[i]=a[i];
		
		}
		void modifyArray(string x){
			++size;
			string a[size];
			for(int i = 0;i<size-1;i++){
				a[i] = arr[i];
			}
			a[size-1] = x;
			delete[] arr;
			arr = new string[size];
			for(int i = 0;i<size;i++){
				arr[i] = a[i];
			}
			
		}
		void printArray(){
			for(int i = 0;i<size;i++){
				cout << arr[i] << " ";
			}
			cout << endl;
			cout << "price: " << price;
			cout << endl << "number of pages: " << number_of_pages;
			
		}

		Book& operator+=(const Book& other){
			this->number_of_pages += other.number_of_pages;
			this->price += other.price;
			return *this;
		}	
};
int main() {
  	ios::sync_with_stdio(0);//faster io
   	cin.tie(0);//faster io
	string name = "Problem Solving with c++";
	string a[3]{"Defining Classes", "inheritance", "Templates"};
	Book book(&name , 31.50, 700, a,3);
	book.modifyArray("Pointers and Dynamic arrays");
	book.printArray();
	Book b(&name,  4, 400, a,3);
	b.printArray();
	book+=b;
	b.printArray();
	cout << "done" << endl;
	
   return 0;  
   	
}
