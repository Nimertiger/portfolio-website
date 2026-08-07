import java.util.*;


# String 
# boolean
# System.out.println("hello world");
# myint.toString();


int [] intArray = {1,2,3,4,5};
for(int i : intArray)
	System.out.println(i);



	//declaration
String[] ids = {"g000123", "b000456"};
//declaration
String[] namesArray;
namesArray = new String[2];
//insertion
namesArray[0]= "Julia";
namesArray[1]= "Tom";
//access
String firstElement = namesArray[0];
//removal
namesArray[0] = null;



//declaration
ArrayList<String> namesAList = new
ArrayList<String>();
//insertion
namesAList.add("Julia");
namesAList.add("Tom");
//access
String SecondName = namesAList.get(1);
//removal
namesAList.remove(SecondName);




try {
// read a text from a file
} catch(EOFException e) {
//The end of file
} catch(FileNotFoundException e){
//The file is not there
}


Scanner sc = new Scanner(System.in);

String username = sc.nextLine();
int age = sc.nextInt();
sc.close();


/////////////////////
@Webservlet("/Servlet")
public class myservlet extends httpservlet{

@override

protect void doPost(httpsSevletRequest request, httpServletResponse res)
	throws Servlet IOEsception, IOException{

		string username = request.getParameter("username");

		res.setContentType("text/html")
		string uuid = UUID.randomUUID().tostring();
			
		res.header("UUID", uuid);
		PrintWriter out = res.getWrite();


		//  send status 
		if(username == null || username.trim().isempty()){
			response.setStatus(httpservletreponse.SC_BAD_REQUEST)

			
			request.setAttribute("error message", "error username can't be mt")
			//forward the request 
			RequestDispatcher dispatcher = request.getRequestDispatcher('/error');
			dispatcher.forward(request,response);	


		}
		response.setStatus(httpservletresponse.SC_OK)
		RequestDispatcher dispatcher = request.getRequestDispatcher('/success');
		dispatcher.forward(reuqest,response);
		
		// redirect 
		response.sendRedirect("page.html");

	}
}

string htmltemplate = loadhtml();

string reponse = temp.replace("{{username}}", username);

out.println(response)

@webservlet('/users/*')
Public class secServlet extends httpservlet{
	@Override
	protected void doget(httpservletrequest req, httpservlet res) throws 
	ServletExcpetion, IOException{
		
		// get path info 
		string path = req.getpathinfo();
		string uri = req.getRequestURI();



	}


}
